/**
 * @file rpu_safety.h
 * @brief RPU 4.0 universal dynamic safety limit (header-only, allocation-free).
 *
 *   T(r) = T_base * [ 1 + alpha * r^(-gamma) ],   r = v / v_max,   gamma > 0
 *
 * Because gamma > 0, T(r) -> +inf as r -> 0+ (stationary vehicle). The limit is
 * regularised by clamping r to [r_min, 1], where r_min solves T(r_min) = T_max:
 *
 *   r_min = ( alpha / (T_max / T_base - 1) )^(1 / gamma)
 *
 * Hence T is strictly decreasing and bounded: T in [T_base (1 + alpha), T_max].
 * Any invalid speed (NaN, <= 0, +inf) maps to the worst case T_max (fail-safe).
 *
 * Author: Samuel Hasiholan Omega Purba, S. Tr. T.
 */
#pragma once
#include <cmath>
#include <cstdint>

namespace rpu {

struct Params {
  float tBaseMs;   ///< T_base [ms]
  float alpha;     ///< dimensionless gain
  float gamma;     ///< decay exponent (> 0)
  float vMaxMps;   ///< design lane speed [m/s]
  float tMaxMs;    ///< regularisation cap [ms], must exceed T_base (1 + alpha)
};

class SafetyLimit {
 public:
  explicit SafetyLimit(const Params& p) : p_(p) {
    valid_ = p.tBaseMs > 0.0f && p.alpha > 0.0f && p.gamma > 0.0f && p.vMaxMps > 0.0f &&
             p.tMaxMs > p.tBaseMs * (1.0f + p.alpha);
    rMin_ = valid_ ? std::pow(p.alpha / (p.tMaxMs / p.tBaseMs - 1.0f), 1.0f / p.gamma) : 1.0f;
  }

  bool     valid() const { return valid_; }
  float    ratioFloor() const { return rMin_; }
  float    speedFloorMps() const { return rMin_ * p_.vMaxMps; }
  uint32_t minHoldMs() const { return toMs(p_.tBaseMs * (1.0f + p_.alpha)); }
  uint32_t maxHoldMs() const { return toMs(p_.tMaxMs); }

  /// Safety hold [ms] for a measured vehicle speed [m/s].
  uint32_t holdMs(float vMps) const {
    if (!valid_ || !(vMps > 0.0f) || !std::isfinite(vMps)) return maxHoldMs();
    float r = vMps / p_.vMaxMps;
    if (r < rMin_) r = rMin_;
    if (r > 1.0f) r = 1.0f;
    float t = p_.tBaseMs * (1.0f + p_.alpha * std::pow(r, -p_.gamma));
    if (t > p_.tMaxMs) t = p_.tMaxMs;  // guards float rounding at r = r_min
    return toMs(t);
  }

  /// Occupancy-based speed estimate: v = L_eff / t_occ. Returns +inf for t_occ = 0,
  /// which holdMs() maps to T_max (conservative).
  static float estimateSpeedMps(float effectiveLengthM, uint32_t occupancyMs) {
    if (occupancyMs == 0) return INFINITY;
    return effectiveLengthM * 1000.0f / static_cast<float>(occupancyMs);
  }

 private:
  static uint32_t toMs(float t) { return static_cast<uint32_t>(std::ceil(t)); }
  Params p_;
  float  rMin_ = 1.0f;
  bool   valid_ = false;
};

}  // namespace rpu
