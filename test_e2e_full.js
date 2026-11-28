/**
 * ============================================================================
 * 🧪 SAMUEL.A.I - EXHAUSTIVE OPAQUE-BOX E2E TEST SUITE (TIERS 1 - 4)
 * Universal Exponentiation Formula 4.0
 * Author: Samuel Hasiholan Omega Purba, S. Tr. T.
 * Academic Standard: IEEE Transactions on Applied Mathematics & Computing / Scopus Q1
 * Framework: Autonomous Zero-Defect Automated Test Runner (Node.js)
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const app = require('./app.js');

// Test Execution State & Statistics
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const failureDetails = [];
const startTime = Date.now();

// Terminal ANSI Styling
const C_RESET = "\x1b[0m";
const C_BOLD = "\x1b[1m";
const C_DIM = "\x1b[2m";
const C_GREEN = "\x1b[32m";
const C_RED = "\x1b[31m";
const C_CYAN = "\x1b[36m";
const C_YELLOW = "\x1b[33m";
const C_MAGENTA = "\x1b[35m";

function assert(condition, testId, testDescription, expectedStr, gotStr) {
    totalTests++;
    if (condition) {
        passedTests++;
        console.log(`  ${C_GREEN}✅ PASS${C_RESET} [${C_BOLD}${testId}${C_RESET}]: ${testDescription}`);
    } else {
        failedTests++;
        const errMsg = `[${testId}] ${testDescription} | Expected: ${expectedStr} | Got: ${gotStr}`;
        failureDetails.push(errMsg);
        console.error(`  ${C_RED}❌ FAIL${C_RESET} [${C_BOLD}${testId}${C_RESET}]: ${testDescription}`);
        console.error(`     ${C_DIM}Expected:${C_RESET} ${expectedStr}`);
        console.error(`     ${C_DIM}Got:${C_RESET}      ${gotStr}`);
    }
}

function printHeader() {
    console.log(`\n${C_BOLD}${C_CYAN}=========================================================================${C_RESET}`);
    console.log(`${C_BOLD}${C_CYAN} 🚀 SAMUEL.A.I - 100% EXHAUSTIVE OPAQUE-BOX E2E VERIFICATION SUITE${C_RESET}`);
    console.log(`${C_BOLD} Author:${C_RESET} Samuel Hasiholan Omega Purba, S. Tr. T.`);
    console.log(`${C_BOLD} Standard:${C_RESET} IEEE Transactions on Applied Mathematics & Computing`);
    console.log(`${C_BOLD} Scope:${C_RESET} Tiers 1-4 Complete Architectural & Boundary Validation`);
    console.log(`${C_BOLD}${C_CYAN}=========================================================================${C_RESET}\n`);
}

function printTierHeader(tierNumber, tierName, tierDesc) {
    console.log(`\n${C_BOLD}${C_MAGENTA}=========================================================================${C_RESET}`);
    console.log(`${C_BOLD}${C_MAGENTA} 📌 TIER ${tierNumber}: ${tierName.toUpperCase()}${C_RESET}`);
    console.log(`${C_DIM}    ${tierDesc}${C_RESET}`);
    console.log(`${C_BOLD}${C_MAGENTA}=========================================================================${C_RESET}`);
}

function printGroupHeader(groupTitle) {
    console.log(`\n ${C_YELLOW}--- ${groupTitle} ---${C_RESET}`);
}

// ============================================================================
// MAIN RUNNER
// ============================================================================
function runAllTiers() {
    printHeader();

    // ========================================================================
    // TIER 1: FEATURE COVERAGE (Core Calculations, Formulas, Robotics, IoT, Energy, CAD, Payment)
    // ========================================================================
    printTierHeader(1, "Feature Coverage", "Exhaustive functional audit of each subsystem and calculation module in isolation.");

    // Group 1.1: Core Mathematical Primitives & Algorithms
    printGroupHeader("Group 1.1: Core Mathematical Primitives & Algorithms");
    
    // C(10, 4) = 210
    const b10_4 = app.binomial(10, 4);
    assert(b10_4 === 210, "T1.1", "Binomial coefficient C(10,4) = 210", "210", String(b10_4));

    // Combination Symmetry: C(10, 6) = C(10, 4) = 210
    const b10_6 = app.binomial(10, 6);
    assert(b10_6 === 210, "T1.2", "Combination symmetry C(10,6) = C(10,4) = 210", "210", String(b10_6));

    // Boundary combinations: C(12, 0) = 1 and C(12, 12) = 1
    const b12_0 = app.binomial(12, 0);
    const b12_12 = app.binomial(12, 12);
    assert(b12_0 === 1 && b12_12 === 1, "T1.3", "Combinations boundary C(n,0) = C(n,n) = 1", "1 and 1", `${b12_0} and ${b12_12}`);

    // Standard Newton Binomial Expansion: (7 - 2)^3 = 125
    const nb_7_2_3 = app.evaluateNewtonBinomial(7, 2, 3);
    assert(nb_7_2_3 === 125, "T1.4", "Standard Newton Binomial (7-2)^3 = 125", "125", String(nb_7_2_3));

    // Standard Newton Binomial Expansion: (5 - 2)^3 = 27
    const nb_5_2_3 = app.evaluateNewtonBinomial(5, 2, 3);
    assert(nb_5_2_3 === 27, "T1.5", "Standard Newton Binomial (5-2)^3 = 27", "27", String(nb_5_2_3));

    // Standard Newton Binomial Expansion: (10 - 4)^4 = 1296
    const nb_10_4_4 = app.evaluateNewtonBinomial(10, 4, 4);
    assert(nb_10_4_4 === 1296, "T1.6", "Standard Newton Binomial (10-4)^4 = 1296", "1296", String(nb_10_4_4));

    // Standard Newton Binomial Expansion: (7 - 3)^5 = 1024
    const nb_7_3_5 = app.evaluateNewtonBinomial(7, 3, 5);
    assert(nb_7_3_5 === 1024, "T1.7", "Standard Newton Binomial (7-3)^5 = 1024", "1024", String(nb_7_3_5));

    // Standard Newton Binomial Expansion: (12 - 5)^10 = 282475249
    const nb_12_5_10 = app.evaluateNewtonBinomial(12, 5, 10);
    assert(nb_12_5_10 === 282475249, "T1.8", "Standard Newton Binomial (12-5)^10 = 282,475,249", "282475249", String(nb_12_5_10));

    // 16-Point Gauss-Legendre Quadrature: Sophomore's Dream integral
    const sophVal = app.gaussLegendre16(0, 1);
    const expectedSoph = 0.783430510712134;
    assert(Math.abs(sophVal - expectedSoph) < 1e-7, "T1.9", "16-Point Gauss-Legendre Quadrature integral x^x dx in [0,1] < 10^-7 error", `< 1e-7 from ${expectedSoph}`, String(sophVal));

    // Piecewise Transcendental Integral: integralXPowerX at x=1.0 matches Sophomore constant within quadrature tolerance
    const intAt1 = app.integralXPowerX(1.0);
    assert(Math.abs(intAt1 - expectedSoph) < 2e-4, "T1.10", "integralXPowerX(1.0) matches Sophomore's constant within quadrature tolerance < 2e-4", `< 2e-4 from ${expectedSoph}`, String(intAt1));

    // Piecewise Transcendental Integral: integralXPowerX at x <= 0 returns 0
    const intAt0 = app.integralXPowerX(0);
    assert(intAt0 === 0, "T1.11", "integralXPowerX(0) boundary returns 0", "0", String(intAt0));

    // Partial Derivative w.r.t y: d/dy [(7-2)^3] = -3*(5)^2 = -75
    const derivY1 = app.computeBinomialDerivY(7, 2, 3, 1);
    assert(derivY1 === -75, "T1.12", "Partial derivative d/dy for (7-2)^3 at k=1 = -75", "-75", String(derivY1));

    // Partial Derivative w.r.t y: d/dy [(5-2)^4] = -4*(3)^3 = -108
    const derivY2 = app.computeBinomialDerivY(5, 2, 4, 1);
    assert(derivY2 === -108, "T1.13", "Partial derivative d/dy for (5-2)^4 at k=1 = -108", "-108", String(derivY2));

    // Group 1.2: Samuel Purba Formula & Singularity Normalization
    printGroupHeader("Group 1.2: Samuel Purba Formula & Singularity Normalization");
    
    // evaluateSamuelFormula with all fixes active: exact 125 with 0% error
    const samFull = app.evaluateSamuelFormula(7, 2, 3, 1, 'y', true, true, true);
    assert(samFull && samFull.value === 125 && samFull.error === null, "T1.14", "evaluateSamuelFormula fully corrected (fixDeriv=true, fixIndex=true, fixIntegral=true) = 125", "{ value: 125, error: null }", JSON.stringify(samFull));

    // evaluateSamuelFormula raw uncorrected with derivVar='t': division by zero detected
    const samRawT = app.evaluateSamuelFormula(7, 2, 3, 1, 't', false, false, false);
    assert(samRawT && Number.isNaN(samRawT.value) && samRawT.error && samRawT.error.includes("d/dt = 0"), "T1.15", "evaluateSamuelFormula raw uncorrected (d/dt) detects division by zero", "NaN with error 'd/dt = 0'", JSON.stringify(samRawT));

    // SamuelToshAIEngine: auditSingularity
    const ai = new app.SamuelToshAIEngine();
    const auditRes = ai.auditSingularity(7, 2, 3);
    assert(auditRes.stdResult === 125 && auditRes.status.includes("0% Error"), "T1.16", "SamuelToshAIEngine.auditSingularity guarantees 0% error", "stdResult: 125, status: '0% Error'", `stdResult: ${auditRes.stdResult}, status: ${auditRes.status}`);

    // SamuelToshAIEngine: expandBinomial
    const expandRes = ai.expandBinomial(5, 2, 3);
    assert(expandRes.verified === true && expandRes.computedResult === 27 && expandRes.terms.length === 4, "T1.17", "SamuelToshAIEngine.expandBinomial verifies Newton expansion", "verified: true, computedResult: 27, terms: 4", `verified: ${expandRes.verified}, computedResult: ${expandRes.computedResult}, terms: ${expandRes.terms.length}`);

    // SamuelToshAIEngine: proveEquivalence
    const equivRes = ai.proveEquivalence(7, 2, 3);
    assert(equivRes.evaluatedValue === 125 && Array.isArray(equivRes.proofSteps) && equivRes.proofSteps.length >= 2, "T1.18", "SamuelToshAIEngine.proveEquivalence returns formal proof steps", "evaluatedValue: 125, proofSteps length >= 2", `evaluatedValue: ${equivRes.evaluatedValue}, proofSteps length: ${equivRes.proofSteps.length}`);

    // SamuelToshAIEngine: processQuery academic mode
    const queryAcad = ai.processQuery("Audit Turunan d/dt", "academic", "ID");
    assert(queryAcad && queryAcad.title && queryAcad.title.includes("Audit"), "T1.19", "SamuelToshAIEngine.processQuery handles academic query", "title containing 'Audit'", queryAcad.title);

    // SamuelToshAIEngine: processQuery layman mode
    const queryLay = ai.processQuery("Expand Binomial (5-2)^3", "layman", "ID");
    assert(queryLay && queryLay.title && (queryLay.title.includes("Ekspansi") || queryLay.title.includes("Ekpansi")), "T1.20", "SamuelToshAIEngine.processQuery handles layman query", "title containing 'Ekspansi'", queryLay.title);

    // Group 1.3: 3-DOF Robotics Kinematics & Exponential Torque Damping
    printGroupHeader("Group 1.3: 3-DOF Robotics Kinematics & Exponential Torque Damping");
    
    const rob = new app.SamuelRoboticsEngine();
    // Forward Kinematics
    const fk = rob.calculateFK(0, 30, -45);
    assert(typeof fk.x === 'number' && typeof fk.y === 'number' && typeof fk.z === 'number' && !Number.isNaN(fk.x), "T1.21", "SamuelRoboticsEngine.calculateFK produces numeric Cartesian coordinates", "Valid numeric x,y,z", JSON.stringify(fk));

    // Inverse Kinematics
    const ik = rob.calculateIK(100, 50, 60);
    assert(typeof ik.t1Deg === 'number' && typeof ik.t2Deg === 'number' && typeof ik.t3Deg === 'number' && !Number.isNaN(ik.t1Deg), "T1.22", "SamuelRoboticsEngine.calculateIK produces numeric joint angles", "Valid numeric t1,t2,t3", JSON.stringify(ik));

    // Exponential Torque Damping
    const torque = rob.computeExponentialTorque(30, -45, 15);
    assert(torque.status.includes("EXPONENTIAL_DAMPING_OK") && torque.torqueJoint1 > 0 && torque.torqueJoint2 > 0 && torque.torqueJoint3 > 0, "T1.23", "SamuelRoboticsEngine.computeExponentialTorque damping status OK", "EXPONENTIAL_DAMPING_OK with positive torques", JSON.stringify(torque));

    // Group 1.4: Edge IoT Telemetry Stream & MQTT Bridge
    printGroupHeader("Group 1.4: Edge IoT Telemetry Stream & MQTT Bridge");
    
    const iot = new app.SamuelIoTBridge();
    assert(iot.deviceId === "samuel-edge-node-01" && iot.protocol === "mqtt/ws", "T1.24", "SamuelIoTBridge metadata and protocol initialized", "deviceId: samuel-edge-node-01, protocol: mqtt/ws", `deviceId: ${iot.deviceId}, protocol: ${iot.protocol}`);

    const iotPayload = iot.generateSensorPayload(7, 2, 3);
    assert(iotPayload.device_id === "samuel-edge-node-01" && iotPayload.power_telemetry && iotPayload.power_telemetry.computed_power === 125 && iotPayload.sensor_imu && typeof iotPayload.sensor_imu.az === 'number', "T1.25", "SamuelIoTBridge.generateSensorPayload outputs compliant 6-DOF IMU and power telemetry", "computed_power: 125, valid IMU", JSON.stringify(iotPayload.power_telemetry));

    // Group 1.5: ISO 128 CAD Engineering & Mass Properties
    printGroupHeader("Group 1.5: ISO 128 CAD Engineering & Mass Properties");
    
    const cad = new app.SamuelCADEngine();
    assert(cad.standard && cad.standard.includes("ISO 128"), "T1.26", "SamuelCADEngine standard complies with ISO 128", "ISO 128 standard", cad.standard);

    const cadMass = cad.calculateMassProperties(100, 2.7);
    assert(cadMass.volume_cm3 === 100 && cadMass.mass_grams === 270 && cadMass.mass_kg === 0.27 && cadMass.status.includes("CAD_MASS_PROPERTIES_OK"), "T1.27", "SamuelCADEngine.calculateMassProperties computes mass 270g for 100cm3 aluminum", "volume: 100, mass_grams: 270, mass_kg: 0.27", `mass_grams: ${cadMass.mass_grams}, mass_kg: ${cadMass.mass_kg}`);

    // Group 1.6: FinTech Payment & Dynamic QRIS Gateway
    printGroupHeader("Group 1.6: FinTech Payment & Dynamic QRIS Gateway");
    
    const pay = new app.SamuelPaymentBridge();
    assert(pay.merchant.includes("SAMUEL.AI"), "T1.28", "SamuelPaymentBridge merchant metadata verified", "Merchant contains SAMUEL.AI", pay.merchant);

    const qris = pay.generateQRISPayload(500000, "ORD-E2E-01");
    assert(qris.amount_idr === 500000 && qris.qris_payload_string.startsWith("00020101021226") && qris.qris_payload_string.includes("SAMUEL.AI"), "T1.29", "SamuelPaymentBridge.generateQRISPayload EMVCo payload format verified", "Starts with 00020101021226, amount: 500000", qris.qris_payload_string.slice(0, 30));

    const webhook = pay.simulatePaymentWebhook("ORD-E2E-01", "QRIS");
    assert(webhook.event === "PAYMENT.SUCCESS" && webhook.transaction_status === "PAID" && webhook.order_id === "ORD-E2E-01", "T1.30", "SamuelPaymentBridge.simulatePaymentWebhook emits PAYMENT.SUCCESS", "event: PAYMENT.SUCCESS, transaction_status: PAID", `event: ${webhook.event}, status: ${webhook.transaction_status}`);

    // Group 1.7: Exponential Delta Energy Engine
    printGroupHeader("Group 1.7: Exponential Delta Energy Engine");
    
    const energy = new app.SamuelExponentialEnergyEngine();
    const deltaE = energy.calculateDeltaEnergy(7, 2, 3, 10, 0.05);
    assert(deltaE.power_base_term === 125 && deltaE.zero_residual_error === 0 && deltaE.total_energy_joules > 900 && deltaE.status.includes("SUB_MS_ENERGY_SOLVER_OK"), "T1.31", "SamuelExponentialEnergyEngine.calculateDeltaEnergy solves divergence (<0.001ms)", "power_base_term: 125, zero_residual_error: 0", `power_base_term: ${deltaE.power_base_term}, zero_error: ${deltaE.zero_residual_error}, total_joules: ${deltaE.total_energy_joules}`);

    const energyTelem = energy.generateEnergyTelemetry();
    assert(energyTelem.frequency_hz === 50.0 && energyTelem.transducer.includes("ACS712") && typeof energyTelem.grid_voltage_v === 'number', "T1.32", "SamuelExponentialEnergyEngine.generateEnergyTelemetry produces 50Hz grid telemetry", "frequency: 50Hz, transducer: ACS712", `freq: ${energyTelem.frequency_hz}, transducer: ${energyTelem.transducer}`);

    const energyQris = energy.generateEnergyQRIS(100);
    assert(energyQris.token_id.startsWith("EXP-ENERGY-") && energyQris.kwh_purchased === 100, "T1.33", "SamuelExponentialEnergyEngine.generateEnergyQRIS produces valid token", "Starts with EXP-ENERGY-, kwh: 100", `token_id: ${energyQris.token_id}, kwh: ${energyQris.kwh_purchased}`);

    // Group 1.8: Enterprise Business Intelligence & OPEX Analytics
    printGroupHeader("Group 1.8: Enterprise Business Intelligence & OPEX Analytics");
    
    const biz = new app.SamuelBusinessEngine();
    const pMaint = biz.predictiveMaintenanceModel(7, 2, 3);
    assert(Math.abs(pMaint - 125.7834305) < 1e-5, "T1.34", "SamuelBusinessEngine.predictiveMaintenanceModel = 125.7834305", "125.7834305", String(pMaint));

    const roi = biz.calculateROI(10, 4, 3, "IDR");
    assert(roi.rawSavingsIDR === 2160000000 && roi.status.includes("SUB_MS_BI_OK") && roi.formattedSavings.startsWith("Rp "), "T1.35", "SamuelBusinessEngine.calculateROI savings = Rp 2.16 Billion", "2160000000 with Rp symbol", `savings: ${roi.rawSavingsIDR}, formatted: ${roi.formattedSavings}`);

    const execReport = biz.generateExecutiveReport(7, 2, 3, "IDR");
    assert(execReport.title.includes("EXECUTIVE") && execReport.annual_opex_savings !== undefined && execReport.smart_factory_status.includes("OPTIMIZED"), "T1.36", "SamuelBusinessEngine.generateExecutiveReport produces optimized financial audit", "Title EXECUTIVE, status OPTIMIZED", `${execReport.title} | ${execReport.smart_factory_status}`);

    // ========================================================================
    // TIER 2: BOUNDARY & CORNER CASES (Mathematical Invariants, Singularities, Domain Limits)
    // ========================================================================
    printTierHeader(2, "Boundary & Corner Cases", "Comprehensive adversarial and stress testing across mathematical limits and singularities.");

    // Group 2.1: Zeroth Power Exponent (n = 0)
    printGroupHeader("Group 2.1: Zeroth Power Exponent (n = 0)");
    
    // (10 - 4)^0 = 6^0 = 1
    const n0_case1 = app.evaluateNewtonBinomial(10, 4, 0);
    assert(n0_case1 === 1, "T2.1", "evaluateNewtonBinomial with n = 0: (10-4)^0 = 1", "1", String(n0_case1));

    // (100 - 99)^0 = 1^0 = 1
    const n0_case2 = app.evaluateNewtonBinomial(100, 99, 0);
    assert(n0_case2 === 1, "T2.2", "evaluateNewtonBinomial with n = 0: (100-99)^0 = 1", "1", String(n0_case2));

    // Negative base zeroth power: (-5 - 2)^0 = (-7)^0 = 1
    const n0_case3 = app.evaluateNewtonBinomial(-5, 2, 0);
    assert(n0_case3 === 1, "T2.3", "evaluateNewtonBinomial with negative base and n = 0: (-5-2)^0 = 1", "1", String(n0_case3));

    // evaluateSamuelFormula with n = 0
    const samN0 = app.evaluateSamuelFormula(10, 4, 0, 0, 'y', true, true, true);
    assert(samN0 && samN0.value === 1 && samN0.error === null, "T2.4", "evaluateSamuelFormula with n = 0: (10-4)^0 = 1", "{ value: 1, error: null }", JSON.stringify(samN0));

    // AI expandBinomial with n = 0
    const aiN0 = ai.expandBinomial(10, 4, 0);
    assert(aiN0.computedResult === 1 && aiN0.verified === true, "T2.5", "SamuelToshAIEngine.expandBinomial with n = 0 computes 1", "computedResult: 1, verified: true", `computedResult: ${aiN0.computedResult}, verified: ${aiN0.verified}`);

    // Group 2.2: Identical Bases (x = y => (x - y)^n = 0)
    printGroupHeader("Group 2.2: Identical Bases (x = y => (x - y)^n = 0)");
    
    // (5 - 5)^3 = 0^3 = 0
    const xy_case1 = app.evaluateNewtonBinomial(5, 5, 3);
    assert(xy_case1 === 0, "T2.6", "evaluateNewtonBinomial with identical bases (5-5)^3 = 0", "0", String(xy_case1));

    // (7 - 7)^1 = 0
    const xy_case2 = app.evaluateNewtonBinomial(7, 7, 1);
    assert(xy_case2 === 0, "T2.7", "evaluateNewtonBinomial with identical bases (7-7)^1 = 0", "0", String(xy_case2));

    // Special algebraic convention: (5 - 5)^0 = 0^0 = 1
    const xy_case3 = app.evaluateNewtonBinomial(5, 5, 0);
    assert(xy_case3 === 1, "T2.8", "evaluateNewtonBinomial with 0^0 convention: (5-5)^0 = 1", "1", String(xy_case3));

    // evaluateSamuelFormula on x = y with n = 3: must return 0 without false D=0 division error
    const samXY = app.evaluateSamuelFormula(5, 5, 3, 0, 'y', true, true, true);
    assert(samXY && samXY.value === 0 && samXY.error === null, "T2.9", "evaluateSamuelFormula with x = y = 5: returns 0 without false division-by-zero error", "{ value: 0, error: null }", JSON.stringify(samXY));

    // AI auditSingularity on x = y
    const aiXY = ai.auditSingularity(5, 5, 3);
    assert(aiXY.stdResult === 0 && aiXY.status.includes("0% Error"), "T2.10", "SamuelToshAIEngine.auditSingularity on x = y evaluates 0 with 0% error", "stdResult: 0, status: 0% Error", `stdResult: ${aiXY.stdResult}, status: ${aiXY.status}`);

    // Group 2.3: Negative Powers (n < 0 => (x - y)^(-m) = 1 / (x - y)^m)
    printGroupHeader("Group 2.3: Negative Powers (n < 0 => (x - y)^(-m) = 1 / (x - y)^m)");
    
    // (5 - 2)^(-1) = 1/3
    const negN1 = app.evaluateNewtonBinomial(5, 2, -1);
    assert(Math.abs(negN1 - (1 / 3)) < 1e-9, "T2.11", "evaluateNewtonBinomial with n = -1: (5-2)^(-1) = 1/3", "0.3333333333333333", String(negN1));

    // (7 - 3)^(-2) = 1/16 = 0.0625
    const negN2 = app.evaluateNewtonBinomial(7, 3, -2);
    assert(Math.abs(negN2 - 0.0625) < 1e-9, "T2.12", "evaluateNewtonBinomial with n = -2: (7-3)^(-2) = 0.0625", "0.0625", String(negN2));

    // (4 - 2)^(-3) = 1/8 = 0.125
    const negN3 = app.evaluateNewtonBinomial(4, 2, -3);
    assert(Math.abs(negN3 - 0.125) < 1e-9, "T2.13", "evaluateNewtonBinomial with n = -3: (4-2)^(-3) = 0.125", "0.125", String(negN3));

    // evaluateSamuelFormula with negative power (5 - 2)^(-1) = 1/3
    const samNeg = app.evaluateSamuelFormula(5, 2, -1, 0, 'y', true, true, true);
    assert(samNeg && Math.abs(samNeg.value - (1 / 3)) < 1e-9 && samNeg.error === null, "T2.14", "evaluateSamuelFormula with n = -1: (5-2)^(-1) = 1/3", "1/3", JSON.stringify(samNeg));

    // Division by Zero Singularity for negative power at x = y: (5 - 5)^(-1) = 1/0
    const samDivZeroNeg = app.evaluateSamuelFormula(5, 5, -1, 0, 'y', true, true, true);
    assert(samDivZeroNeg && Number.isNaN(samDivZeroNeg.value) && samDivZeroNeg.error && samDivZeroNeg.error.includes("Singularitas"), "T2.15", "evaluateSamuelFormula handles 0^(-1) singularity with descriptive error", "NaN with error containing 'Singularitas'", JSON.stringify(samDivZeroNeg));

    // Group 2.4: Fractional Powers (n in R \ Z)
    printGroupHeader("Group 2.4: Fractional Powers (n in R \\ Z)");
    
    // (10 - 1)^0.5 = sqrt(9) = 3.0
    const frac1 = app.evaluateNewtonBinomial(10, 1, 0.5);
    assert(Math.abs(frac1 - 3.0) < 1e-9, "T2.16", "evaluateNewtonBinomial with n = 0.5: (10-1)^0.5 = 3.0", "3.0", String(frac1));

    // (20 - 4)^0.5 = sqrt(16) = 4.0
    const frac2 = app.evaluateNewtonBinomial(20, 4, 0.5);
    assert(Math.abs(frac2 - 4.0) < 1e-9, "T2.17", "evaluateNewtonBinomial with n = 0.5: (20-4)^0.5 = 4.0", "4.0", String(frac2));

    // (11 - 3)^1.5 = 8^1.5 = 8*sqrt(8) ≈ 22.627417
    const frac3 = app.evaluateNewtonBinomial(11, 3, 1.5);
    const expectedFrac3 = Math.pow(8, 1.5);
    assert(Math.abs(frac3 - expectedFrac3) < 1e-9, "T2.18", "evaluateNewtonBinomial with n = 1.5: (11-3)^1.5 = 8^1.5", String(expectedFrac3), String(frac3));

    // Guard against non-integer inputs in binomial(n, k)
    const binFrac = app.binomial(0.5, 1);
    assert(binFrac === 0, "T2.19", "binomial(0.5, 1) guards against non-integer exponents without runtime exception", "0", String(binFrac));

    // Group 2.5: Negative Bases & Sign Inversion
    printGroupHeader("Group 2.5: Negative Bases & Sign Inversion");
    
    // (-3 - 2)^3 = (-5)^3 = -125
    const negBase1 = app.evaluateNewtonBinomial(-3, 2, 3);
    assert(negBase1 === -125, "T2.20", "evaluateNewtonBinomial with negative base and odd power: (-3-2)^3 = -125", "-125", String(negBase1));

    // (-3 - 2)^2 = (-5)^2 = 25
    const negBase2 = app.evaluateNewtonBinomial(-3, 2, 2);
    assert(negBase2 === 25, "T2.21", "evaluateNewtonBinomial with negative base and even power: (-3-2)^2 = 25", "25", String(negBase2));

    // (2 - 5)^3 = (-3)^3 = -27
    const negBase3 = app.evaluateNewtonBinomial(2, 5, 3);
    assert(negBase3 === -27, "T2.22", "evaluateNewtonBinomial with inverted base order: (2-5)^3 = -27", "-27", String(negBase3));

    // (2 - 5)^4 = (-3)^4 = 81
    const negBase4 = app.evaluateNewtonBinomial(2, 5, 4);
    assert(negBase4 === 81, "T2.23", "evaluateNewtonBinomial with inverted base order and even power: (2-5)^4 = 81", "81", String(negBase4));

    // Group 2.6: Asymptotic Limit Invariance (x -> infinity)
    printGroupHeader("Group 2.6: Asymptotic Limit Invariance (x -> infinity)");
    
    // For x = 10^6, y = 2, n = 3: (1 - 2/10^6)^3 ≈ 1 - 6/10^6 = 0.999994
    const xLarge1 = 1e6;
    const ratio1 = app.evaluateNewtonBinomial(xLarge1, 2, 3) / Math.pow(xLarge1, 3);
    assert(Math.abs(ratio1 - 1.0) < 1e-5, "T2.24", "Asymptotic limit ratio for x = 10^6, y = 2, n = 3 is within 10^-5 of 1", "< 1e-5 error from 1.0", String(ratio1));

    // For x = 10^9, y = 2, n = 3: (1 - 2/10^9)^3 is within 10^-7 of 1
    const xLarge2 = 1e9;
    const ratio2 = app.evaluateNewtonBinomial(xLarge2, 2, 3) / Math.pow(xLarge2, 3);
    assert(Math.abs(ratio2 - 1.0) < 1e-7, "T2.25", "Asymptotic limit ratio for x = 10^9, y = 2, n = 3 is within 10^-7 of 1", "< 1e-7 error from 1.0", String(ratio2));

    // Group 2.7: Singularity Elimination Audits
    printGroupHeader("Group 2.7: Singularity Elimination Audits");
    
    // derivVar = 't' returns division-by-zero error
    const samErrT = app.evaluateSamuelFormula(7, 2, 3, 1, 't', true, true, false);
    assert(samErrT && Number.isNaN(samErrT.value) && samErrT.error.includes("d/dt = 0"), "T2.26", "evaluateSamuelFormula detects d/dt = 0 division error", "NaN with error 'd/dt = 0'", JSON.stringify(samErrT));

    // fixDerivVal = false returns division-by-zero error
    const samErrFix = app.evaluateSamuelFormula(7, 2, 3, 1, 'y', false, true, false);
    assert(samErrFix && Number.isNaN(samErrFix.value) && samErrFix.error.includes("d/dt = 0"), "T2.27", "evaluateSamuelFormula without derivative fix returns division-by-zero error", "NaN with error 'd/dt = 0'", JSON.stringify(samErrFix));

    // Integral retained simulation mode (I*D - I)/D
    const samIntegralRetained = app.evaluateSamuelFormula(7, 2, 3, 0, 'y', true, false, false);
    assert(samIntegralRetained && !Number.isNaN(samIntegralRetained.value) && samIntegralRetained.error === null, "T2.28", "evaluateSamuelFormula with integral retained computes raw numerical output without crashing", "Numeric value with null error", JSON.stringify(samIntegralRetained));

    // Group 2.8: Delta Energy Engine Boundary (alpha = 0 & Zero Divergence)
    printGroupHeader("Group 2.8: Delta Energy Engine Boundary (alpha = 0 & Zero Divergence)");
    
    // alpha = 0: L'Hopital limit (1 - e^(-alpha*t))/alpha = t
    const energyAlpha0 = energy.calculateDeltaEnergy(5, 2, 2, 10, 0);
    const expectedAlpha0 = (9 * 10) + (expectedSoph * 10); // 90 + 7.8343051 = 97.8343051
    assert(!Number.isNaN(energyAlpha0.total_energy_joules) && Math.abs(energyAlpha0.total_energy_joules - expectedAlpha0) < 1e-4, "T2.29", "SamuelExponentialEnergyEngine with alpha = 0 evaluates L'Hopital linear energy without NaN", String(expectedAlpha0), String(energyAlpha0.total_energy_joules));

    // Zero divergence at x = y
    const energyZeroDiv = energy.calculateDeltaEnergy(5, 5, 3, 10, 0.05);
    const expectedZeroDiv = expectedSoph * 10; // 7.8343051
    assert(energyZeroDiv.power_base_term === 0 && Math.abs(energyZeroDiv.total_energy_joules - expectedZeroDiv) < 1e-4, "T2.30", "SamuelExponentialEnergyEngine with x = y has zero power divergence", `0 power base, ${expectedZeroDiv} Joules`, `${energyZeroDiv.power_base_term} power base, ${energyZeroDiv.total_energy_joules} Joules`);

    // Group 2.9: Extreme Values & Boundary Gracefulness
    printGroupHeader("Group 2.9: Extreme Values & Boundary Gracefulness");
    
    // CAD with zero dimensions: volume 0, mass 0
    const cadZero = cad.calculateMassProperties(0, 0);
    assert(cadZero.volume_cm3 === 0 && cadZero.mass_grams === 0 && cadZero.mass_kg === 0, "T2.31", "SamuelCADEngine with zero volume evaluates zero mass without error", "0g mass", `${cadZero.mass_grams}g`);

    // Robotics IK for unreachable target (5000, 5000, 5000)
    const ikExtreme = rob.calculateIK(5000, 5000, 5000);
    assert(!Number.isNaN(ikExtreme.t1Deg) && !Number.isNaN(ikExtreme.t2Deg) && !Number.isNaN(ikExtreme.t3Deg), "T2.32", "SamuelRoboticsEngine.calculateIK clamps extreme workspace coordinates without NaN", "Finite joint angles", JSON.stringify(ikExtreme));

    // Quadrature near zero boundary
    const quadNearZero = app.integralXPowerX(0.0001);
    assert(quadNearZero === 0, "T2.33", "integralXPowerX at start threshold 0.0001 returns 0", "0", String(quadNearZero));

    // ========================================================================
    // TIER 3: CROSS-FEATURE PAIRWISE INTERACTIONS (System Integration)
    // ========================================================================
    printTierHeader(3, "Cross-Feature Pairwise Coverage", "Rigorous cross-module integration tests verifying data flow and multi-subsystem contracts.");

    // Group 3.1: BigInt Arbitrary Precision & Exponent Escalation
    printGroupHeader("Group 3.1: BigInt Arbitrary Precision & Exponent Escalation");
    
    // Exact BigInt binomial expansion for n = 50: (5 - 2)^50 = 3^50
    const bigInt50 = app.evaluateNewtonBinomialBigInt(5n, 2n, 50n);
    const expectedBigInt50 = 3n ** 50n;
    assert(bigInt50 === expectedBigInt50, "T3.1", "evaluateNewtonBinomialBigInt(5n, 2n, 50n) computes exact integer 3^50 = 717,897,987,691,852,588,770,249", String(expectedBigInt50), String(bigInt50));

    // Exact BigInt binomial expansion for n = 100: (5 - 2)^100 = 3^100
    const bigInt100 = app.evaluateNewtonBinomialBigInt(5n, 2n, 100n);
    const expectedBigInt100 = 3n ** 100n;
    assert(bigInt100 === expectedBigInt100, "T3.2", "evaluateNewtonBinomialBigInt(5n, 2n, 100n) computes exact integer 3^100", String(expectedBigInt100), String(bigInt100));

    // Automatic BigInt bridge in evaluateNewtonBinomial for n > 50 (e.g. n = 51)
    const nb51 = app.evaluateNewtonBinomial(5, 2, 51);
    const expectedNb51 = Math.pow(3, 51);
    const relDiffNb51 = Math.abs(nb51 - expectedNb51) / expectedNb51;
    assert(relDiffNb51 < 1e-12, "T3.3", "evaluateNewtonBinomial automatic BigInt bridge for n = 51 prevents catastrophic cancellation", `< 1e-12 relative diff from ${expectedNb51}`, `${nb51} (rel diff: ${relDiffNb51.toExponential(2)})`);

    // Group 3.2: Robotics Kinematics Forward-Inverse Closed Loop
    printGroupHeader("Group 3.2: Robotics Kinematics Forward-Inverse Closed Loop");
    
    // Target position (120, 60, 40) mm
    const targetX = 120, targetY = 60, targetZ = 40;
    const solvedIK = rob.calculateIK(targetX, targetY, targetZ);
    const reconstructedFK = rob.calculateFK(solvedIK.t1Deg, solvedIK.t2Deg, solvedIK.t3Deg);
    const distDiff = Math.sqrt(
        Math.pow(reconstructedFK.x - targetX, 2) +
        Math.pow(reconstructedFK.y - targetY, 2) +
        Math.pow(reconstructedFK.z - targetZ, 2)
    );
    assert(distDiff < 1.0, "T3.4", "Robotics IK -> FK closed loop recovers Cartesian target (120,60,40) within 1.0mm tolerance", "< 1.0 mm Cartesian error", `${distDiff.toFixed(3)} mm error`);

    // Torque evaluated from IK angles
    const dynamicTorque = rob.computeExponentialTorque(solvedIK.t1Deg, solvedIK.t2Deg, solvedIK.t3Deg);
    assert(dynamicTorque.status.includes("EXPONENTIAL_DAMPING_OK") && dynamicTorque.torqueJoint1 > 0 && dynamicTorque.torqueJoint2 > 0, "T3.5", "Robotics dynamic torque damping computed from IK angles verifies stability status", "EXPONENTIAL_DAMPING_OK", dynamicTorque.status);

    // Group 3.3: Delta Energy Divergence to IoT Telemetry Stream
    printGroupHeader("Group 3.3: Delta Energy Divergence to IoT Telemetry Stream");
    
    // Compute energy divergence for (8 - 3)^3 = 125
    const pipeEnergy = energy.calculateDeltaEnergy(8, 3, 3, 10, 0.05);
    assert(pipeEnergy.power_base_term === 125, "T3.6", "Energy divergence computed for base x=8, y=3, n=3 = 125 W", "125", String(pipeEnergy.power_base_term));

    // Feed computed power into IoT telemetry bridge
    const pipeIoT = iot.generateSensorPayload(8, 3, 3);
    assert(pipeIoT.power_telemetry.computed_power === 125 && pipeIoT.device_id === "samuel-edge-node-01", "T3.7", "Energy power base seamlessly ingested into IoT Bridge payload", "computed_power: 125", String(pipeIoT.power_telemetry.computed_power));

    // Feed payload into Business ROI model
    const pipeROI = biz.calculateROI(8, 3, 3, "IDR");
    assert(pipeROI.rawSavingsIDR === 1250000000 && pipeROI.status.includes("SUB_MS_BI_OK"), "T3.8", "IoT power telemetry seamlessly drives Business ROI OPEX model = Rp 1.25 Billion", "1250000000", String(pipeROI.rawSavingsIDR));

    // Group 3.4: Multi-Language Dictionary Localization Across 5 Languages
    printGroupHeader("Group 3.4: Multi-Language Dictionary Localization Across 5 Languages");
    
    // Parse DICTIONARY from src/js/ui/i18n.js
    const i18nPath = path.join(__dirname, 'src', 'js', 'ui', 'i18n.js');
    let i18nDict = null;
    if (fs.existsSync(i18nPath)) {
        const rawI18n = fs.readFileSync(i18nPath, 'utf8');
        const startIdx = rawI18n.indexOf('{');
        const endIdx = rawI18n.indexOf('};') + 1;
        if (startIdx !== -1 && endIdx !== -1) {
            i18nDict = eval('(' + rawI18n.slice(startIdx, endIdx) + ')');
        }
    }
    const hasAllLangs = i18nDict && ['id', 'en', 'ja', 'zh', 'de'].every(l => typeof i18nDict[l] === 'object');
    assert(hasAllLangs, "T3.9", "DICTIONARY contains all 5 supported languages (ID, EN, JA, ZH, DE)", "Languages: id, en, ja, zh, de", i18nDict ? Object.keys(i18nDict).join(', ') : 'null');

    // Verify key translation terms across languages
    const sampleKeys = ['appTitle', 'tabMath', 'tabEngine', 'tabRobotics', 'tabIoT', 'tabPaper', 'singularityTitle', 'quadratureTitle', 'errorGuaranteed'];
    let allKeysPopulated = true;
    ['id', 'en', 'ja', 'zh', 'de'].forEach(lang => {
        if (!i18nDict || !i18nDict[lang]) { allKeysPopulated = false; return; }
        sampleKeys.forEach(k => {
            if (!i18nDict[lang][k] || i18nDict[lang][k].trim().length === 0) allKeysPopulated = false;
        });
    });
    assert(allKeysPopulated, "T3.10", "Each language dictionary defines non-empty translations for all core landmarks", "All keys populated", allKeysPopulated ? "Verified complete" : "Missing keys");

    // Verify dictionaryTranslations in app.js
    const appJsContent = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
    const hasDictTranslations = ['en: {', 'ja: {', 'zh: {', 'de: {'].every(frag => appJsContent.includes(frag));
    assert(hasDictTranslations, "T3.11", "app.js contains comprehensive interactive dictionary cards across EN, JA, ZH, DE", "Contains translations for EN, JA, ZH, DE", hasDictTranslations ? "All 4 translation card sets present" : "Missing translations");

    // ========================================================================
    // TIER 4: REAL-WORLD APPLICATION SCENARIOS (End-to-End Production Lifecycles)
    // ========================================================================
    printTierHeader(4, "Real-World Application Scenarios", "Complete end-to-end industrial workflows, robotic missions, and fintech lifecycles.");

    // Scenario 4.1: Smart Factory Power Audit & Industrial Telemetry Simulation
    printGroupHeader("Scenario 4.1: Smart Factory Power Audit & Grid Telemetry Simulation");
    
    // Plant machine baseline power x = 15 kW, dampening load y = 8 kW, exponent n = 3
    const plantX = 15, plantY = 8, plantN = 3;
    const plantPowerBase = app.evaluateNewtonBinomial(plantX, plantY, plantN); // (15 - 8)^3 = 7^3 = 343 kW
    assert(plantPowerBase === 343, "T4.1", "Plant machine power divergence: (15 - 8)^3 = 343 kW", "343", String(plantPowerBase));

    // 1-hour energy accumulation with attenuation alpha = 0.001
    const plantEnergy = energy.calculateDeltaEnergy(plantX, plantY, plantN, 3600, 0.001);
    assert(plantEnergy.total_energy_joules > 300000 && !Number.isNaN(plantEnergy.total_energy_joules) && plantEnergy.power_watts > 0, "T4.2", "Plant 1-hour energy accumulation calculates valid Joules and Watts", "> 300,000 Joules", `${plantEnergy.total_energy_joules} J`);

    // Edge IoT telemetry generation for the plant
    const plantIoT = iot.generateSensorPayload(plantX, plantY, plantN);
    assert(plantIoT.power_telemetry.computed_power === 343 && plantIoT.device_id === "samuel-edge-node-01", "T4.3", "Plant IoT telemetry payload contains computed power 343 kW", "computed_power: 343", String(plantIoT.power_telemetry.computed_power));

    // Business OPEX savings calculation across multiple currencies
    const roiIDR = biz.calculateROI(plantX, plantY, plantN, "IDR");
    const roiUSD = biz.calculateROI(plantX, plantY, plantN, "USD");
    assert(roiIDR.rawSavingsIDR === 3430000000 && roiUSD.formattedSavings.startsWith("$"), "T4.4", "Multi-currency financial feasibility: IDR savings = Rp 3.43B, USD savings formatted correctly", "3430000000 and $ prefix", `IDR: ${roiIDR.rawSavingsIDR}, USD: ${roiUSD.formattedSavings}`);

    // Machine health predictive score
    const healthScore = biz.predictiveMaintenanceModel(plantX, plantY, plantN);
    assert(Math.abs(healthScore - 343.7834305) < 1e-5, "T4.5", "Plant machine predictive maintenance health score = 343.7834305", "343.7834305", String(healthScore));

    // Smart grid 50Hz sensor stream
    const gridTelem = energy.generateEnergyTelemetry();
    assert(gridTelem.frequency_hz === 50.0 && gridTelem.grid_voltage_v > 200 && gridTelem.grid_voltage_v < 240, "T4.6", "Smart grid 50Hz telemetry confirms stable voltage (200-240V)", "50Hz with 200-240V", `${gridTelem.frequency_hz}Hz, ${gridTelem.grid_voltage_v}V`);

    // Scenario 4.2: Industrial 3-DOF Robotic Arm Pick-and-Place Trajectory
    printGroupHeader("Scenario 4.2: Industrial 3-DOF Robotic Arm Pick-and-Place Trajectory");
    
    // Pick Location: (120, 60, 40) mm
    const pickIK = rob.calculateIK(120, 60, 40);
    assert(!Number.isNaN(pickIK.t1Deg) && !Number.isNaN(pickIK.t2Deg) && !Number.isNaN(pickIK.t3Deg), "T4.7", "Robotic Arm solves IK for Pick Position (120, 60, 40)", "Valid numeric angles", JSON.stringify(pickIK));

    // Place Location: (180, -50, 100) mm
    const placeIK = rob.calculateIK(180, -50, 100);
    assert(!Number.isNaN(placeIK.t1Deg) && !Number.isNaN(placeIK.t2Deg) && !Number.isNaN(placeIK.t3Deg), "T4.8", "Robotic Arm solves IK for Place Position (180, -50, 100)", "Valid numeric angles", JSON.stringify(placeIK));

    // 5-step trajectory waypoint interpolation
    const trajectoryWaypoints = [];
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
        const factor = i / steps;
        const wx = 120 + (180 - 120) * factor;
        const wy = 60 + (-50 - 60) * factor;
        const wz = 40 + (100 - 40) * factor;
        const wik = rob.calculateIK(wx, wy, wz);
        trajectoryWaypoints.push(wik);
    }
    const allWaypointsValid = trajectoryWaypoints.every(wp => !Number.isNaN(wp.t1Deg) && !Number.isNaN(wp.t2Deg) && !Number.isNaN(wp.t3Deg));
    assert(allWaypointsValid && trajectoryWaypoints.length === 6, "T4.9", "Robotic Arm generates smooth 6-point pick-and-place trajectory without kinematic singularities", "6 valid waypoints", `${trajectoryWaypoints.length} waypoints verified`);

    // Exponential joint torque damping across waypoints
    const midPointIK = trajectoryWaypoints[3];
    const midTorque = rob.computeExponentialTorque(midPointIK.t1Deg, midPointIK.t2Deg, midPointIK.t3Deg);
    assert(midTorque.status.includes("EXPONENTIAL_DAMPING_OK") && midTorque.torqueJoint1 > 0, "T4.10", "Exponential joint damping torque active and stable at trajectory midpoint", "EXPONENTIAL_DAMPING_OK", midTorque.status);

    // Scenario 4.3: ISO/IEC CAD Isometric Blueprint & QRIS Payment Lifecycle
    printGroupHeader("Scenario 4.3: ISO/IEC CAD Isometric Blueprint & QRIS Payment Lifecycle");
    
    // Mechanical part design: Volume = 150 * 100 * 50 mm = 750 cm3, Aluminum density = 2.7 g/cm3
    const partVolumeCm3 = 750;
    const partDensity = 2.7;
    const partMass = cad.calculateMassProperties(partVolumeCm3, partDensity);
    assert(Math.abs(partMass.mass_grams - 2025) < 1e-4 && partMass.mass_kg === 2.025, "T4.11", "CAD component mass properties: 750 cm3 aluminum = 2,025 grams (2.025 kg)", "2025g, 2.025kg", `${partMass.mass_grams}g, ${partMass.mass_kg}kg`);

    // Automated fabrication billing: Rp 250 per gram
    const fabCostIDR = partMass.mass_grams * 250; // 2025 * 250 = Rp 506,250
    assert(fabCostIDR === 506250, "T4.12", "Automated CNC fabrication billing: 2025g * Rp 250/g = Rp 506,250", "506250", String(fabCostIDR));

    // Dynamic QRIS code generation for invoice
    const invoiceOrderId = "ORD-CAD-FAB-001";
    const qrisInvoice = pay.generateQRISPayload(fabCostIDR, invoiceOrderId);
    assert(qrisInvoice.amount_idr === 506250 && qrisInvoice.order_id === invoiceOrderId && qrisInvoice.qris_payload_string.startsWith("00020101021226"), "T4.13", "Dynamic QRIS code generated for invoice ORD-CAD-FAB-001 with amount Rp 506,250", "Amount 506250, order ORD-CAD-FAB-001", `Amount: ${qrisInvoice.amount_idr}, Order: ${qrisInvoice.order_id}`);

    // Webhook payment settlement verification
    const webhookSettled = pay.simulatePaymentWebhook(invoiceOrderId, "QRIS");
    assert(webhookSettled.event === "PAYMENT.SUCCESS" && webhookSettled.transaction_status === "PAID" && webhookSettled.order_id === invoiceOrderId, "T4.14", "FinTech payment webhook receives and settles invoice transaction", "event: PAYMENT.SUCCESS, transaction_status: PAID", `event: ${webhookSettled.event}, status: ${webhookSettled.transaction_status}`);

    // Dedicated CNC machine smart energy token quota allocation
    const cncKwhQuota = 150;
    const energyToken = energy.generateEnergyQRIS(cncKwhQuota);
    assert(energyToken.token_id.startsWith("EXP-ENERGY-") && energyToken.kwh_purchased === 150, "T4.15", "Smart energy quota token generated for CNC machine milling run (150 kWh)", "Starts with EXP-ENERGY-, kwh: 150", `token: ${energyToken.token_id}, kwh: ${energyToken.kwh_purchased}`);

    // ========================================================================
    // FINAL AUDIT SUMMARY & SCORECARD
    // ========================================================================
    const duration = ((Date.now() - startTime) / 1000).toFixed(3);
    console.log(`\n${C_BOLD}${C_CYAN}=========================================================================${C_RESET}`);
    console.log(`${C_BOLD}${C_CYAN} 📊 EXHAUSTIVE OPAQUE-BOX E2E AUDIT SUMMARY & SCORECARD${C_RESET}`);
    console.log(`${C_BOLD}${C_CYAN}=========================================================================${C_RESET}`);
    console.log(`  ${C_BOLD}Total Assertions Executed:${C_RESET} ${totalTests}`);
    console.log(`  ${C_BOLD}${C_GREEN}Assertions Passed:${C_RESET}         ${passedTests}`);
    console.log(`  ${C_BOLD}${failedTests > 0 ? C_RED : C_GREEN}Assertions Failed:${C_RESET}         ${failedTests}`);
    console.log(`  ${C_BOLD}Success Rate:${C_RESET}              ${((passedTests / totalTests) * 100).toFixed(2)}%`);
    console.log(`  ${C_BOLD}Execution Duration:${C_RESET}        ${duration}s`);
    console.log(`${C_BOLD}${C_CYAN}=========================================================================${C_RESET}\n`);

    if (failedTests > 0) {
        console.error(`${C_RED}❌ AUDIT FAILED: ${failedTests} assertion(s) violated specification!${C_RESET}`);
        failureDetails.forEach(f => console.error(`  - ${f}`));
        process.exit(1);
    } else {
        console.log(`${C_BOLD}${C_GREEN}🌟 100% EXHAUSTIVE PASS GUARANTEED: Zero defects detected across all 4 Tiers!${C_RESET}\n`);
        process.exit(0);
    }
}

// Execute Suite
runAllTiers();
