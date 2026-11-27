const app = require('../../../app.js');

console.log("=== EDGE CASE STRESS TEST FOR SAMUEL.AI MATH & LOGIC ===");

// 1. Extreme inputs for evaluateNewtonBinomial
console.log("\n1. Testing evaluateNewtonBinomial with extreme values:");
try {
    console.log("  x=1000, y=999, n=3:", app.evaluateNewtonBinomial(1000, 999, 3));
    console.log("  x=0, y=0, n=3:", app.evaluateNewtonBinomial(0, 0, 3));
    console.log("  x=5, y=5, n=3 (x=y):", app.evaluateNewtonBinomial(5, 5, 3));
    console.log("  x=5, y=5, n=0 (x=y, n=0):", app.evaluateNewtonBinomial(5, 5, 0));
    console.log("  x=7, y=2, n=0:", app.evaluateNewtonBinomial(7, 2, 0));
    console.log("  x=7, y=2, n=-1 (negative n):", app.evaluateNewtonBinomial(7, 2, -1));
    console.log("  x=7, y=2, n=35 (n > 30):", app.evaluateNewtonBinomial(7, 2, 35));
} catch (e) {
    console.error("  Error in evaluateNewtonBinomial:", e.message);
}

// 2. Testing binomial coefficient bounds
console.log("\n2. Testing binomial(n, k):");
try {
    console.log("  binomial(0, 0):", app.binomial(0, 0));
    console.log("  binomial(-1, 0):", app.binomial(-1, 0));
    console.log("  binomial(35, 10):", app.binomial(35, 10));
    console.log("  binomial(100, 50):", app.binomial(100, 50));
} catch (e) {
    console.error("  Error in binomial:", e.message);
}

// 3. Testing computeBinomialDerivY
console.log("\n3. Testing computeBinomialDerivY:");
try {
    console.log("  x=7, y=2, n=3, k=0:", app.computeBinomialDerivY(7, 2, 3, 0));
    console.log("  x=7, y=7, n=3, k=0 (x=y):", app.computeBinomialDerivY(7, 7, 3, 0));
    console.log("  x=7, y=2, n=0, k=0 (n=0):", app.computeBinomialDerivY(7, 2, 0, 0));
    console.log("  x=7, y=2, n=-1, k=0 (n=-1):", app.computeBinomialDerivY(7, 2, -1, 0));
} catch (e) {
    console.error("  Error in computeBinomialDerivY:", e.message);
}

// 4. Testing integralXPowerX
console.log("\n4. Testing integralXPowerX:");
try {
    console.log("  x=0:", app.integralXPowerX(0));
    console.log("  x=-1 (negative):", app.integralXPowerX(-1));
    console.log("  x=1:", app.integralXPowerX(1));
    console.log("  x=5:", app.integralXPowerX(5));
    console.log("  x=50:", app.integralXPowerX(50));
    console.log("  x=150:", app.integralXPowerX(150));
} catch (e) {
    console.error("  Error in integralXPowerX:", e.message);
}

// 5. Testing SamuelExponentialEnergyEngine with edge cases
console.log("\n5. Testing SamuelExponentialEnergyEngine calculateDeltaEnergy:");
try {
    const energy = new app.SamuelExponentialEnergyEngine();
    console.log("  Default (7, 2, 3, 10, 0.05):", energy.calculateDeltaEnergy(7, 2, 3, 10, 0.05));
    console.log("  t=0 (div by t check):", energy.calculateDeltaEnergy(7, 2, 3, 0, 0.05));
    console.log("  alpha=0 (expTerm div by alpha check):", energy.calculateDeltaEnergy(7, 2, 3, 10, 0));
} catch (e) {
    console.error("  Error in calculateDeltaEnergy:", e.message);
}
