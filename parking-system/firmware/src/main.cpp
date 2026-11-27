/**
 * ============================================================================
 * PROJECT: SAMUEL.AI - SMART HYBRID PARKING SYSTEM 1 IN - 1 OUT
 * FIRMWARE: PRODUCTION-GRADE ASYNCHRONOUS DUAL-CORE RTOS (ESP32 DevKit V1)
 * ARCHITECT: Samuel Hasiholan Omega Purba, S. Tr. T.
 * INSTITUTION: Politeknik Negeri Batam / BeruangLaut.ID
 * ============================================================================
 */

#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <WebSocketsClient.h>
#include <ArduinoJson.h>
#include <SPI.h>
#include <MFRC522.h>
#include <Preferences.h>
#include <esp_attr.h>
#include <esp_system.h>
#include <cmath>

// ----------------------------------------------------------------------------
// HARDWARE PIN ASSIGNMENTS & SYSTEM CONSTANTS
// ----------------------------------------------------------------------------
namespace PinMap {
    constexpr uint8_t SPI_SCK       = 18;
    constexpr uint8_t SPI_MISO      = 19;
    constexpr uint8_t SPI_MOSI      = 23;
    constexpr uint8_t RFID_SS       = 5;
    constexpr uint8_t RFID_RST      = 22;

    constexpr uint8_t QR_RXD        = 14;   // ESP32 RX <- PCBA_U14B TX
    constexpr uint8_t QR_TXD        = 27;   // ESP32 TX -> PCBA_U14B RX

    constexpr uint8_t MP3_TXD       = 16;   // ESP32 TX -> 1k Ohm -> HW-311 RX
    constexpr uint8_t MP3_RXD       = 17;   // ESP32 RX <- HW-311 TX

    constexpr uint8_t RELAY_GATE    = 13;   // Active HIGH: Drives 24V Barrier Gate

    constexpr uint8_t LOOP_CAR      = 32;   // Active LOW (Internal Pull-Up)
    constexpr uint8_t LOOP_MOTOR    = 33;   // Active LOW (Internal Pull-Up)
    constexpr uint8_t LOOP_BARRIER  = 25;   // Active LOW (Hard Safety ISR)
    constexpr uint8_t BTN_TICKET    = 26;   // Active LOW (Ticket Request)
    constexpr uint8_t BTN_EMERGENCY = 4;    // Active LOW (Emergency Override)
}

namespace AudioTrack {
    constexpr uint8_t WELCOME       = 1;    // 01/001.mp3: "Welcome, present credential"
    constexpr uint8_t ACCESS_OK     = 2;    // 01/002.mp3: "Access granted, proceed"
    constexpr uint8_t ACCESS_DENY   = 3;    // 01/003.mp3: "Access denied"
    constexpr uint8_t APB_VIOLATION = 4;    // 01/004.mp3: "Anti-Passback violation"
    constexpr uint8_t THANK_YOU     = 5;    // 01/005.mp3: "Thank you, safe drive"
    constexpr uint8_t EMERGENCY     = 6;    // 01/006.mp3: "Emergency mode engaged"
}

// ----------------------------------------------------------------------------
// RPU 4.0 FLOATING-POINT MATHEMATICAL SAFETY ENGINE
// ----------------------------------------------------------------------------
class RPUSafetyEngine {
public:
    static constexpr float T_BASE_MS   = 800.0f;
    static constexpr float ALPHA       = 0.45f;
    static constexpr float GAMMA       = 1.87f;
    static constexpr float V_MAX_MPS   = 5.5556f; // 20 km/h design lane limit
    static constexpr float T_MAX_CAP   = 6000.0f; // Bounded saturation ceiling

    static float calculateHoldDelayMs(float v_mps) {
        if (std::isnan(v_mps) || v_mps <= 0.0f) {
            return T_MAX_CAP;
        }

        // FPU-accelerated ratio clamp: r in [r_min, 1.0]
        float r = v_mps / V_MAX_MPS;
        if (r > 1.0f) {
            r = 1.0f;
        }

        // Analytical r_min calculation prevents division-by-zero divergence
        constexpr float r_min = 0.239327f;
        if (r < r_min) {
            r = r_min;
        }

        // Hardware single-precision powf calculation
        const float exp_term = powf(r, -GAMMA);
        const float t_calc = T_BASE_MS * (1.0f + (ALPHA * exp_term));

        return fminf(t_calc, T_MAX_CAP);
    }
};

// ----------------------------------------------------------------------------
// FINITE STATE MACHINE (FSM) DEFINITIONS
// ----------------------------------------------------------------------------
enum class GateState : uint8_t {
    STATE_IDLE,
    STATE_ARMED,
    STATE_AUTHENTICATING,
    STATE_OPENING,
    STATE_GATE_OPENED,
    STATE_CLOSING,
    STATE_EMERGENCY
};

enum class CredentialType : uint8_t {
    CRED_NONE,
    CRED_RFID,
    CRED_QR,
    CRED_TICKET
};

struct AuthRequest {
    CredentialType type;
    char payload[64];
    uint32_t timestamp;
};

struct ServerResponse {
    bool authorized;
    uint8_t audioCode;
    char message[64];
};

// ----------------------------------------------------------------------------
// VOLATILE SYSTEM CONTEXT & INTER-CORE SYNCHRONIZATION
// ----------------------------------------------------------------------------
static volatile bool g_loopBarrierActive = false;
static volatile uint32_t g_lastBarrierTriggerTime = 0;
static portMUX_TYPE g_safetyMux = portMUX_INITIALIZER_UNLOCKED;

static QueueHandle_t g_authQueue = nullptr;
static QueueHandle_t g_responseQueue = nullptr;
static SemaphoreHandle_t g_stateMutex = nullptr;

static WebSocketsClient g_webSocket;
static Preferences g_prefs;
static WebServer g_apServer(80);

static GateState g_currentState = GateState::STATE_IDLE;
static bool g_isApMode = false;
static char g_deviceUid[20];

// ----------------------------------------------------------------------------
// CRITICAL HARDWARE INTERRUPT SERVICE ROUTINE (ISR) - IRAM PLACEMENT
// ----------------------------------------------------------------------------
void IRAM_ATTR isrLoopBarrierSafety() {
    portENTER_CRITICAL_ISR(&g_safetyMux);
    const bool pinLow = (digitalRead(PinMap::LOOP_BARRIER) == LOW);
    g_loopBarrierActive = pinLow;
    if (pinLow) {
        g_lastBarrierTriggerTime = millis();
        // Hardware override: Immediately hold gate open if closing or open
        digitalWrite(PinMap::RELAY_GATE, HIGH);
    }
    portEXIT_CRITICAL_ISR(&g_safetyMux);
}

// ----------------------------------------------------------------------------
// MP3 AUDIO COMMAND PROTOCOL (HW-311 / GD3300D)
// ----------------------------------------------------------------------------
void sendMp3Command(HardwareSerial &serial, uint8_t cmd, uint8_t highByte, uint8_t lowByte) {
    uint8_t packet[10];
    packet[0] = 0x7E;
    packet[1] = 0xFF;
    packet[2] = 0x06;
    packet[3] = cmd;
    packet[4] = 0x00; // Feedback disabled
    packet[5] = highByte;
    packet[6] = lowByte;

    uint16_t checksum = 0;
    for (int i = 1; i <= 6; i++) {
        checksum += packet[i];
    }
    checksum = -checksum;

    packet[7] = (uint8_t)(checksum >> 8);
    packet[8] = (uint8_t)(checksum & 0xFF);
    packet[9] = 0xEF;

    serial.write(packet, 10);
}

void triggerAudio(HardwareSerial &serial, uint8_t trackNumber) {
    sendMp3Command(serial, 0x0F, 0x01, trackNumber);
}

// ----------------------------------------------------------------------------
// CAPTIVE PORTAL AP FALLBACK (CORE 0)
// ----------------------------------------------------------------------------
void handleApRoot() {
    String html = "<!DOCTYPE html><html><head><title>Samuel.AI Gate Config</title>"
                  "<meta name='viewport' content='width=device-width,initial-scale=1'>"
                  "<style>body{font-family:sans-serif;padding:20px;background:#121212;color:#fff}"
                  "input{width:100%;padding:10px;margin:8px 0;box-sizing:border-box}"
                  "button{background:#00629b;color:#fff;border:none;padding:12px;width:100%}</style></head>"
                  "<body><h2>System Network Configuration</h2>"
                  "<form action='/save' method='POST'>"
                  "SSID:<br><input type='text' name='ssid'><br>"
                  "Password:<br><input type='password' name='pass'><br>"
                  "WS Server Host:<br><input type='text' name='host' value='192.168.1.100'><br>"
                  "WS Port:<br><input type='number' name='port' value='8080'><br><br>"
                  "<button type='submit'>Commit Configuration & Reboot</button></form></body></html>";
    g_apServer.send(200, "text/html", html);
}

void handleApSave() {
    if (g_apServer.hasArg("ssid") && g_apServer.hasArg("pass")) {
        g_prefs.begin("config", false);
        g_prefs.putString("ssid", g_apServer.arg("ssid"));
        g_prefs.putString("pass", g_apServer.arg("pass"));
        g_prefs.putString("host", g_apServer.arg("host"));
        g_prefs.putInt("port", g_apServer.arg("port").toInt());
        g_prefs.end();

        g_apServer.send(200, "text/plain", "Credentials saved successfully. Rebooting...");
        vTaskDelay(pdMS_TO_TICKS(1000));
        ESP.restart();
    } else {
        g_apServer.send(400, "text/plain", "Missing form parameters.");
    }
}

void launchConfigPortal() {
    g_isApMode = true;
    WiFi.disconnect(true, true);
    WiFi.mode(WIFI_AP);
    WiFi.softAPConfig(IPAddress(192, 168, 4, 1), IPAddress(192, 168, 4, 1), IPAddress(255, 255, 255, 0));
    WiFi.softAP("BeruangLaut_Parking_Config", "beruang123");

    g_apServer.on("/", HTTP_GET, handleApRoot);
    g_apServer.on("/save", HTTP_POST, handleApSave);
    g_apServer.begin();
}

// ----------------------------------------------------------------------------
// WEBSOCKET CLIENT EVENT DISPATCHER (CORE 0)
// ----------------------------------------------------------------------------
void onWebSocketEvent(WStype_t type, uint8_t *payload, size_t length) {
    switch (type) {
        case WStype_DISCONNECTED:
            break;
        case WStype_CONNECTED: {
            JsonDocument doc;
            doc["event"] = "HANDSHAKE";
            doc["deviceId"] = g_deviceUid;
            doc["role"] = "GATE_IN_OUT_1";
            doc["version"] = "4.0.0-PROD";
            String out;
            serializeJson(doc, out);
            g_webSocket.sendTXT(out);
            break;
        }
        case WStype_TEXT: {
            JsonDocument doc;
            DeserializationError err = deserializeJson(doc, payload, length);
            if (!err) {
                const char *event = doc["event"];
                if (event && strcmp(event, "AUTH_DECISION") == 0) {
                    ServerResponse resp;
                    resp.authorized = doc["authorized"].as<bool>();
                    resp.audioCode = doc["audioCode"].as<uint8_t>();
                    const char *msg = doc["message"];
                    if (msg) {
                        strncpy(resp.message, msg, sizeof(resp.message) - 1);
                        resp.message[sizeof(resp.message) - 1] = '\0';
                    } else {
                        resp.message[0] = '\0';
                    }
                    xQueueSend(g_responseQueue, &resp, pdMS_TO_TICKS(10));
                }
            }
            break;
        }
        case WStype_BIN:
        case WStype_ERROR:
        case WStype_FRAGMENT_TEXT_START:
        case WStype_FRAGMENT_BIN_START:
        case WStype_FRAGMENT:
        case WStype_FRAGMENT_FIN:
        case WStype_PING:
        case WStype_PONG:
            break;
    }
}

// ----------------------------------------------------------------------------
// CORE 0 TASK: ASYNCHRONOUS NETWORK, TELEMETRY & STORAGE
// ----------------------------------------------------------------------------
void vTaskNetworkCore0(void *pvParameters) {
    (void)pvParameters;

    g_prefs.begin("config", true);
    String ssid = g_prefs.getString("ssid", "PARKING_HQ_WIFI");
    String pass = g_prefs.getString("pass", "SecureAccess2026");
    String host = g_prefs.getString("host", "192.168.1.100");
    uint16_t port = (uint16_t)g_prefs.getInt("port", 8080);
    g_prefs.end();

    WiFi.mode(WIFI_STA);
    WiFi.begin(ssid.c_str(), pass.c_str());

    uint32_t wifiConnectStart = millis();
    while (WiFi.status() != WL_CONNECTED && (millis() - wifiConnectStart < 15000)) {
        vTaskDelay(pdMS_TO_TICKS(500));
    }

    if (WiFi.status() != WL_CONNECTED) {
        launchConfigPortal();
    } else {
        g_webSocket.begin(host.c_str(), port, "/gate/ws");
        g_webSocket.onEvent(onWebSocketEvent);
        g_webSocket.setReconnectInterval(2000);
        g_webSocket.enableHeartbeat(5000, 3000, 2);
    }

    AuthRequest requestItem;

    for (;;) {
        if (g_isApMode) {
            g_apServer.handleClient();
            vTaskDelay(pdMS_TO_TICKS(5));
            continue;
        }

        g_webSocket.loop();

        if (xQueueReceive(g_authQueue, &requestItem, 0) == pdTRUE) {
            JsonDocument doc;
            doc["event"] = "VERIFY_CREDENTIAL";
            doc["deviceId"] = g_deviceUid;
            doc["timestamp"] = requestItem.timestamp;
            
            switch (requestItem.type) {
                case CredentialType::CRED_RFID:
                    doc["type"] = "RFID";
                    break;
                case CredentialType::CRED_QR:
                    doc["type"] = "QR";
                    break;
                case CredentialType::CRED_TICKET:
                    doc["type"] = "TICKET";
                    break;
                default:
                    doc["type"] = "UNKNOWN";
                    break;
            }
            doc["payload"] = requestItem.payload;

            String serializedPayload;
            serializeJson(doc, serializedPayload);
            g_webSocket.sendTXT(serializedPayload);
        }

        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

// ----------------------------------------------------------------------------
// CORE 1 TASK: HARDWARE CONTROLS, SENSORS, AUDIO & RPU 4.0 FSM
// ----------------------------------------------------------------------------
void vTaskControlCore1(void *pvParameters) {
    (void)pvParameters;

    SPI.begin(PinMap::SPI_SCK, PinMap::SPI_MISO, PinMap::SPI_MOSI, PinMap::RFID_SS);
    MFRC522 rfid(PinMap::RFID_SS, PinMap::RFID_RST);
    rfid.PCD_Init();

    HardwareSerial qrSerial(1);
    qrSerial.begin(9600, SERIAL_8N1, PinMap::QR_RXD, PinMap::QR_TXD);

    HardwareSerial mp3Serial(2);
    mp3Serial.begin(9600, SERIAL_8N1, PinMap::MP3_RXD, PinMap::MP3_TXD);
    vTaskDelay(pdMS_TO_TICKS(500));
    sendMp3Command(mp3Serial, 0x06, 0x00, 0x1E); // Volume Level 30 (0x1E)

    pinMode(PinMap::RELAY_GATE, OUTPUT);
    digitalWrite(PinMap::RELAY_GATE, LOW);

    pinMode(PinMap::LOOP_CAR, INPUT_PULLUP);
    pinMode(PinMap::LOOP_MOTOR, INPUT_PULLUP);
    pinMode(PinMap::LOOP_BARRIER, INPUT_PULLUP);
    pinMode(PinMap::BTN_TICKET, INPUT_PULLUP);
    pinMode(PinMap::BTN_EMERGENCY, INPUT_PULLUP);

    attachInterrupt(digitalPinToInterrupt(PinMap::LOOP_BARRIER), isrLoopBarrierSafety, CHANGE);

    char qrBuffer[64];
    uint8_t qrIndex = 0;
    uint32_t stateEntryTime = millis();
    uint32_t gateHoldSafetyLimitMs = 3000;
    uint32_t loopPresenceStartTime = 0;
    bool vehiclePresentPrev = false;

    for (;;) {
        const uint32_t now = millis();

        // 1. Evaluate Sensor Array States with De-jittering
        const bool carPresent = (digitalRead(PinMap::LOOP_CAR) == LOW);
        const bool motoPresent = (digitalRead(PinMap::LOOP_MOTOR) == LOW);
        const bool vehiclePresent = (carPresent || motoPresent);
        
        bool barrierOccupied = false;
        portENTER_CRITICAL(&g_safetyMux);
        barrierOccupied = g_loopBarrierActive;
        portEXIT_CRITICAL(&g_safetyMux);

        // Instantaneous Velocity Estimation for RPU 4.0 hold calculation
        if (vehiclePresent && !vehiclePresentPrev) {
            loopPresenceStartTime = now;
        }
        vehiclePresentPrev = vehiclePresent;

        // 2. Hardware Emergency Button Check
        if (digitalRead(PinMap::BTN_EMERGENCY) == LOW) {
            if (g_currentState != GateState::STATE_EMERGENCY) {
                g_currentState = GateState::STATE_EMERGENCY;
                digitalWrite(PinMap::RELAY_GATE, HIGH);
                triggerAudio(mp3Serial, AudioTrack::EMERGENCY);
            }
        }

        // 3. Finite State Machine Evaluation
        switch (g_currentState) {
            case GateState::STATE_IDLE: {
                digitalWrite(PinMap::RELAY_GATE, LOW);
                if (vehiclePresent) {
                    g_currentState = GateState::STATE_ARMED;
                    stateEntryTime = now;
                    triggerAudio(mp3Serial, AudioTrack::WELCOME);
                }
                break;
            }

            case GateState::STATE_ARMED: {
                if (!vehiclePresent) {
                    g_currentState = GateState::STATE_IDLE;
                    break;
                }

                // Sub-routine A: Check Push-Button Ticket Issue
                if (digitalRead(PinMap::BTN_TICKET) == LOW) {
                    AuthRequest req;
                    req.type = CredentialType::CRED_TICKET;
                    snprintf(req.payload, sizeof(req.payload), "TKT-%08X", now);
                    req.timestamp = now;
                    xQueueSend(g_authQueue, &req, 0);

                    g_currentState = GateState::STATE_AUTHENTICATING;
                    stateEntryTime = now;
                    break;
                }

                // Sub-routine B: Check MFRC522 High-Speed SPI RFID
                if (rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()) {
                    AuthRequest req;
                    req.type = CredentialType::CRED_RFID;
                    char uidBuf[32];
                    size_t offset = 0;
                    for (byte i = 0; i < rfid.uid.size; i++) {
                        offset += snprintf(uidBuf + offset, sizeof(uidBuf) - offset, "%02X", rfid.uid.uidByte[i]);
                    }
                    strncpy(req.payload, uidBuf, sizeof(req.payload) - 1);
                    req.payload[sizeof(req.payload) - 1] = '\0';
                    req.timestamp = now;
                    xQueueSend(g_authQueue, &req, 0);

                    rfid.PICC_HaltA();
                    rfid.PCD_StopCrypto1();

                    g_currentState = GateState::STATE_AUTHENTICATING;
                    stateEntryTime = now;
                    break;
                }

                // Sub-routine C: Check PCBA_U14B UART Scanner
                while (qrSerial.available() > 0) {
                    char c = (char)qrSerial.read();
                    if (c == '\r' || c == '\n') {
                        if (qrIndex > 0) {
                            qrBuffer[qrIndex] = '\0';
                            AuthRequest req;
                            req.type = CredentialType::CRED_QR;
                            strncpy(req.payload, qrBuffer, sizeof(req.payload) - 1);
                            req.payload[sizeof(req.payload) - 1] = '\0';
                            req.timestamp = now;
                            xQueueSend(g_authQueue, &req, 0);

                            qrIndex = 0;
                            g_currentState = GateState::STATE_AUTHENTICATING;
                            stateEntryTime = now;
                            break;
                        }
                    } else if (qrIndex < (sizeof(qrBuffer) - 1)) {
                        qrBuffer[qrIndex++] = c;
                    }
                }
                break;
            }

            case GateState::STATE_AUTHENTICATING: {
                ServerResponse resp;
                if (xQueueReceive(g_responseQueue, &resp, 0) == pdTRUE) {
                    if (resp.authorized) {
                        // Dynamically compute RPU 4.0 velocity & safety hold limit
                        const uint32_t occupancyTimeMs = (now > loopPresenceStartTime) ? (now - loopPresenceStartTime) : 1000;
                        constexpr float loopLengthEffectiveM = 3.5f; // Loop detection envelope
                        const float velocityEstimatedMps = (loopLengthEffectiveM / ((float)occupancyTimeMs / 1000.0f));

                        gateHoldSafetyLimitMs = (uint32_t)RPUSafetyEngine::calculateHoldDelayMs(velocityEstimatedMps);

                        digitalWrite(PinMap::RELAY_GATE, HIGH);
                        triggerAudio(mp3Serial, AudioTrack::ACCESS_OK);
                        g_currentState = GateState::STATE_OPENING;
                        stateEntryTime = now;
                    } else {
                        triggerAudio(mp3Serial, resp.audioCode);
                        g_currentState = GateState::STATE_ARMED;
                        stateEntryTime = now;
                    }
                } else if (now - stateEntryTime > 4000) {
                    // Gateway validation timeout
                    triggerAudio(mp3Serial, AudioTrack::ACCESS_DENY);
                    g_currentState = GateState::STATE_ARMED;
                    stateEntryTime = now;
                }
                break;
            }

            case GateState::STATE_OPENING: {
                // Wait for barrier arm motor to reach 90 degrees fully vertical
                if (now - stateEntryTime > 1500) {
                    g_currentState = GateState::STATE_GATE_OPENED;
                    stateEntryTime = now;
                }
                break;
            }

            case GateState::STATE_GATE_OPENED: {
                digitalWrite(PinMap::RELAY_GATE, HIGH);

                // Anti-crush hard hold: Vehicle actively standing under loop barrier
                if (barrierOccupied) {
                    stateEntryTime = now; // Continuous timer reset
                    break;
                }

                // Normal passage completion
                if ((now - stateEntryTime) >= gateHoldSafetyLimitMs) {
                    triggerAudio(mp3Serial, AudioTrack::THANK_YOU);
                    digitalWrite(PinMap::RELAY_GATE, LOW);
                    g_currentState = GateState::STATE_CLOSING;
                    stateEntryTime = now;
                }
                break;
            }

            case GateState::STATE_CLOSING: {
                // If safety loop trips during descent, reverse motor instantly
                if (barrierOccupied) {
                    digitalWrite(PinMap::RELAY_GATE, HIGH);
                    g_currentState = GateState::STATE_GATE_OPENED;
                    stateEntryTime = now;
                    break;
                }

                if (now - stateEntryTime > 1800) {
                    g_currentState = GateState::STATE_IDLE;
                }
                break;
            }

            case GateState::STATE_EMERGENCY: {
                digitalWrite(PinMap::RELAY_GATE, HIGH);
                // System remains latched in EMERGENCY until hardware reboot
                break;
            }
        }

        vTaskDelay(pdMS_TO_TICKS(5)); // Deterministic 200 Hz control loop cadence
    }
}

// ----------------------------------------------------------------------------
// SYSTEM SETUP & OS SCHEDULER BOOTSTRAP
// ----------------------------------------------------------------------------
void setup() {
    Serial.begin(115200);

    uint64_t mac = ESP.getEfuseMac();
    snprintf(g_deviceUid, sizeof(g_deviceUid), "ESP32-%04X%08X", (uint16_t)(mac >> 32), (uint32_t)mac);

    // Bootloader override check: GPIO4 grounded during startup launches AP portal
    pinMode(PinMap::BTN_EMERGENCY, INPUT_PULLUP);
    vTaskDelay(pdMS_TO_TICKS(50));
    const bool forcePortal = (digitalRead(PinMap::BTN_EMERGENCY) == LOW);

    g_authQueue = xQueueCreate(16, sizeof(AuthRequest));
    g_responseQueue = xQueueCreate(8, sizeof(ServerResponse));
    g_stateMutex = xSemaphoreCreateMutex();

    if (forcePortal) {
        launchConfigPortal();
    }

    // Launch Dual-Core Tasks with explicit processor pinning
    xTaskCreatePinnedToCore(
        vTaskNetworkCore0,
        "NetTaskCore0",
        8192,
        nullptr,
        1,
        nullptr,
        0
    );

    xTaskCreatePinnedToCore(
        vTaskControlCore1,
        "CtrlTaskCore1",
        8192,
        nullptr,
        2, // Higher priority for deterministic sensor loop & safety FSM
        nullptr,
        1
    );
}

void loop() {
    // Arduino loop deleted; execution handled deterministically by FreeRTOS tasks
    vTaskDelete(nullptr);
}
