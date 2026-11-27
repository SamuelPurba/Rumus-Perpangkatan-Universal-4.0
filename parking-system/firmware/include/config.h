/**
 * @file config.h
 * @brief Hardware ground truth, timing constants and RPU 4.0 parameters.
 *
 * Hybrid Parking System 1 In - 1 Out — ESP32 DevKit V1
 * Author: Samuel Hasiholan Omega Purba, S. Tr. T. (Politeknik Negeri Batam / BeruangLaut.ID)
 */
#pragma once
#include <Arduino.h>

#define FW_VERSION "2.0.0"

// -----------------------------------------------------------------------------
// Pin map (project ground truth)
// -----------------------------------------------------------------------------
namespace pins {
// MFRC522 RFID reader on VSPI
constexpr uint8_t SPI_SCK  = 18;
constexpr uint8_t SPI_MISO = 19;
constexpr uint8_t SPI_MOSI = 23;
constexpr uint8_t RFID_SS  = 5;   // strapping pin: idles HIGH (SS inactive) -> boot-safe
constexpr uint8_t RFID_RST = 22;

// PCBA_U14B barcode/QR scanner on UART1 (pins remapped through the GPIO matrix)
constexpr uint8_t SCANNER_RX = 27;  // ESP32 RX  <- scanner TX
constexpr uint8_t SCANNER_TX = 14;  // ESP32 TX  -> scanner RX

// GD3300D / HW-311 MP3 module on UART2.
// NOTE: the specification assigns TX2 = GPIO16 and RX2 = GPIO17. The DevKit V1
// silkscreen labels GPIO16 "RX2" and GPIO17 "TX2"; because UART signals are
// routed through the GPIO matrix, either assignment is valid. Swap these two
// constants if your harness follows the silkscreen.
constexpr uint8_t MP3_TX = 16;  // ESP32 TX -> 1 kOhm -> module RX
constexpr uint8_t MP3_RX = 17;  // ESP32 RX <- module TX

// Actuator (active HIGH, JQC-3FF-S-Z with 1N4007 freewheeling diode)
constexpr uint8_t RELAY = 13;

// Inputs: active LOW, internal pull-up
constexpr uint8_t LOOP_CAR      = 32;
constexpr uint8_t LOOP_MOTOR    = 33;
constexpr uint8_t LOOP_BARRIER  = 25;  // safety loop under the arm -> hardware ISR
constexpr uint8_t BTN_TICKET    = 26;
constexpr uint8_t BTN_EMERGENCY = 4;   // also: hold during boot -> AP config portal
}  // namespace pins

static_assert(pins::LOOP_BARRIER < 32 && pins::RELAY < 32,
              "ISR fast path uses GPIO bank-0 registers (GPIO_IN_REG / GPIO_OUT_W1TS_REG)");

// -----------------------------------------------------------------------------
// Scheduling, timing and protocol constants
// -----------------------------------------------------------------------------
namespace cfg {
// FreeRTOS partitioning: Core 0 = Wi-Fi/WebSocket, Core 1 = ISR/SPI/UART/FSM
constexpr BaseType_t  CORE_NET   = 0;
constexpr BaseType_t  CORE_CTRL  = 1;
constexpr UBaseType_t PRIO_CTRL  = 5;   // highest application priority
constexpr UBaseType_t PRIO_IO    = 3;
constexpr UBaseType_t PRIO_NET   = 2;
constexpr uint32_t    STACK_CTRL = 6144;
constexpr uint32_t    STACK_IO   = 4096;
constexpr uint32_t    STACK_NET  = 8192;
constexpr uint32_t    CTRL_TICK_MS = 5;  // input sampling period

// Integrating debouncer thresholds (samples x CTRL_TICK_MS)
constexpr uint8_t DEBOUNCE_LOOP_SAMPLES = 4;  // 20 ms
constexpr uint8_t DEBOUNCE_BTN_SAMPLES  = 6;  // 30 ms

// FSM timing
constexpr uint32_t AUTH_TIMEOUT_MS         = 3000;   // server decision deadline
constexpr uint32_t PASSAGE_WAIT_MS         = 30000;  // granted, vehicle must reach barrier loop
constexpr uint32_t ARM_TRAVEL_MS           = 3500;   // T_fall upper bound incl. 30 % margin
constexpr uint32_t LOOP_SETTLE_MS          = 50;     // minimum dwell in VEHICLE_PASSING
constexpr uint32_t DENY_COOLDOWN_MS        = 1500;
constexpr uint32_t PRESENCE_LOST_MS        = 1000;
constexpr uint32_t EMERGENCY_RESET_HOLD_MS = 3000;   // long-press to leave EMERGENCY
constexpr uint32_t BOOT_PORTAL_SAMPLE_MS   = 50;     // GPIO4 low for 50 ms at boot -> portal
constexpr bool     REQUIRE_VEHICLE_PRESENCE = true;  // credentials accepted only with a vehicle

// RPU 4.0 universal safety limit:  T = T_base * [1 + alpha * (v / v_max)^(-gamma)]
constexpr float RPU_T_BASE_MS = 800.0f;
constexpr float RPU_ALPHA     = 0.45f;
constexpr float RPU_GAMMA     = 1.87f;
constexpr float RPU_V_MAX_MPS = 5.556f;   // 20 km/h design speed in the lane
constexpr float RPU_T_MAX_MS  = 6000.0f;  // regularisation cap (removes r -> 0 singularity)

// Speed estimator geometry: v = (L_vehicle + L_loop) / t_occupancy
constexpr float LOOP_LENGTH_M = 1.0f;
constexpr float LEN_CAR_M     = 4.5f;
constexpr float LEN_MOTOR_M   = 2.0f;   // also used when class is unknown (conservative)

// Network
constexpr uint32_t WIFI_CONNECT_TIMEOUT_MS = 20000;
constexpr uint32_t AP_AUTO_STOP_MS         = 60000;  // STA stable this long -> stop auto AP
constexpr uint32_t WS_RECONNECT_MS         = 2000;
constexpr uint32_t WS_HEARTBEAT_MS         = 10000;
constexpr uint32_t WS_PONG_TIMEOUT_MS      = 3000;
constexpr uint8_t  WS_MISSED_PONGS         = 2;
constexpr uint32_t OUTBOX_RETRY_MS         = 1000;
constexpr uint32_t LATENCY_PROBE_MS        = 5000;
constexpr uint16_t WS_PORT_DEFAULT         = 8080;

// RFID
constexpr uint32_t RFID_POLL_MS              = 50;
constexpr uint32_t RFID_SAME_UID_SUPPRESS_MS = 2500;
constexpr uint32_t RFID_HEALTH_MS            = 10000;

// UART peripherals
constexpr uint32_t SCANNER_BAUD       = 9600;
constexpr uint32_t SCANNER_IDLE_MS    = 60;    // frame terminator fallback (no CR/LF)
constexpr uint32_t MP3_BAUD           = 9600;
constexpr uint32_t MP3_BOOT_MS        = 1500;  // module power-up time before first command
constexpr uint32_t MP3_GAP_MS         = 120;   // minimum spacing between commands
constexpr uint8_t  MP3_VOLUME         = 25;    // 0..30

// Configuration access point (fallback / forced by GPIO4 at boot)
constexpr const char* AP_SSID = "BeruangLaut_Parking_Config";
constexpr const char* AP_PASS = "beruanglaut";  // WPA2 requires >= 8 chars: CHANGE BEFORE DEPLOYMENT
}  // namespace cfg

// MicroSD layout: /01/001.mp3 ... /01/006.mp3
namespace track {
constexpr uint8_t FOLDER        = 1;
constexpr uint8_t WELCOME       = 1;  // 01/001.mp3  vehicle detected, present credential
constexpr uint8_t GRANTED       = 2;  // 01/002.mp3  access granted
constexpr uint8_t DENIED        = 3;  // 01/003.mp3  access denied / unknown / offline
constexpr uint8_t ANTI_PASSBACK = 4;  // 01/004.mp3  anti-passback violation
constexpr uint8_t THANK_YOU     = 5;  // 01/005.mp3  passage committed
constexpr uint8_t EMERGENCY     = 6;  // 01/006.mp3  emergency mode
}  // namespace track

#define LOGF(fmt, ...) \
  Serial.printf("[%10lu][%-4s] " fmt "\n", (unsigned long)millis(), pcTaskGetName(nullptr), ##__VA_ARGS__)
