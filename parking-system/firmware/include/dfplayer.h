/**
 * @file dfplayer.h
 * @brief Minimal non-blocking driver for GD3300D / HW-311 (YX5200/DFPlayer protocol).
 *
 * Frame: 7E FF 06 CMD FB PH PL CH CL EF, checksum = -(FF + 06 + CMD + FB + PH + PL).
 * write() only copies 10 bytes into the UART TX ring buffer -> never blocks the caller.
 */
#pragma once
#include <Arduino.h>

class DfPlayer {
 public:
  void begin(HardwareSerial& s) { s_ = &s; }

  void selectSdCard() { send(0x09, 0x0002); }
  void volume(uint8_t v) { send(0x06, v > 30 ? 30 : v); }
  /// Plays /FF/TTT.mp3 (folder 01..99, track 001..255).
  void playFolderTrack(uint8_t folder, uint8_t trackNo) {
    send(0x0F, static_cast<uint16_t>((static_cast<uint16_t>(folder) << 8) | trackNo));
  }

 private:
  void send(uint8_t cmd, uint16_t param) {
    if (s_ == nullptr) return;
    uint8_t f[10] = {0x7E, 0xFF, 0x06, cmd, 0x00,
                     static_cast<uint8_t>(param >> 8), static_cast<uint8_t>(param & 0xFF),
                     0x00, 0x00, 0xEF};
    uint16_t sum = 0;
    for (int i = 1; i <= 6; ++i) sum = static_cast<uint16_t>(sum + f[i]);
    const uint16_t chk = static_cast<uint16_t>(0u - sum);
    f[7] = static_cast<uint8_t>(chk >> 8);
    f[8] = static_cast<uint8_t>(chk & 0xFF);
    s_->write(f, sizeof f);
  }
  HardwareSerial* s_ = nullptr;
};
