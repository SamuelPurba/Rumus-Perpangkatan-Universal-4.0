/**
 * @file shared.h
 * @brief Inter-task contracts (POD messages copied by value through FreeRTOS queues).
 */
#pragma once
#include <Arduino.h>
#include <freertos/FreeRTOS.h>
#include <freertos/queue.h>
#include <freertos/task.h>
#include "config.h"

enum class GateRole : uint8_t { ENTRY = 0, EXIT = 1 };
enum class CredKind : uint8_t { RFID, QR, TICKET };
enum class EvType : uint8_t { CREDENTIAL, AUTH_RESULT, REMOTE_CMD, LINK_UP, LINK_DOWN };
enum class RemoteCmd : uint8_t { NONE, OPEN, RESET_EMERGENCY };
enum class DenyReason : uint8_t { NONE, ANTI_PASSBACK, UNKNOWN, INACTIVE, EXPIRED, BUSY, ROLE, OFFLINE, TIMEOUT, ERROR };

constexpr size_t CRED_MAX     = 48;
constexpr size_t TXN_MAX      = 32;
constexpr size_t MSGID_MAX    = 24;
constexpr size_t NET_JSON_MAX = 320;

/// Event delivered to the control task (core 1).
struct CtrlEvent {
  EvType     type;
  CredKind   kind;
  bool       granted;
  DenyReason reason;
  RemoteCmd  cmd;
  uint32_t   seq;             ///< correlation sequence (AUTH_RESULT)
  char       data[CRED_MAX];  ///< credential (CREDENTIAL)
  char       txn[TXN_MAX];    ///< server transaction id (AUTH_RESULT / REMOTE_CMD)
};

/// Outbound frame delivered to the network task (core 0).
struct NetMsg {
  bool     reliable;  ///< retransmitted until the server ACKs it
  uint32_t seq;
  char     json[NET_JSON_MAX];
};

struct DeviceConfig {
  char     ssid[33];
  char     pass[65];
  char     host[64];
  uint16_t port;
  char     devId[24];
  char     token[48];
  GateRole role;
};

extern QueueHandle_t g_qCtrl;   // CtrlEvent  -> control task
extern QueueHandle_t g_qNet;    // NetMsg     -> network task
extern QueueHandle_t g_qAudio;  // uint8_t    -> IO task
extern DeviceConfig  g_cfg;
extern uint32_t      g_bootId;
extern bool          g_forceConfigPortal;
extern volatile bool g_safeToRestart;
extern volatile bool g_linkReady;

uint32_t nextSeq();
void     formatMsgId(char* out, size_t n, uint32_t seq);
bool     postNet(const char* json, bool reliable, uint32_t seq);
void     playTrack(uint8_t trackNo);
bool     isSafeToken(const char* s, size_t maxLen);

void loadDeviceConfig(DeviceConfig& c);
bool saveDeviceConfig(const DeviceConfig& c);

void ioTask(void* arg);
void netTask(void* arg);
