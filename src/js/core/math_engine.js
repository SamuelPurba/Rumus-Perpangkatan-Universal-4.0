/**
 * SAMUEL.A.I - Core Mathematical Engine (ES6 Module)
 * Rumus Perpangkatan Universal 4.0
 * Author: Samuel Hasiholan Omega Purba, S. Tr. T.
 */

export const GAUSS_NODES_16 = [
    -0.989400934991650, -0.944575023073233, -0.865631202387832, -0.755404408355003,
    -0.617876244402644, -0.458016777657227, -0.281603550779259, -0.095012509837637,
     0.095012509837637,  0.281603550779259,  0.458016777657227,  0.617876244402644,
     0.755404408355003,  0.865631202387832,  0.944575023073233,  0.989400934991650
];

export const GAUSS_WEIGHTS_16 = [
    0.027152459411754, 0.062253523938648, 0.095158511682493, 0.124628971255534,
    0.149595988816577, 0.169156519395003, 0.182603415044924, 0.189450610455068,
    0.189450610455068, 0.182603415044924, 0.169156519395003, 0.149595988816577,
    0.124628971255534, 0.095158511682493, 0.062253523938648, 0.027152459411754
];

export const SOPHOMORE_CONSTANT = 0.7834305107121344;

export function binomial(n, k) {
    const numN = Number(n);
    const numK = Number(k);
    if (!Number.isInteger(numN) || !Number.isInteger(numK)) return 0n;
    if (numK < 0 || numK > numN) return 0n;
    if (numK === 0 || numK === numN) return 1n;
    let nVal = BigInt(numN);
    let kVal = BigInt(numK);
    if (kVal > nVal / 2n) kVal = nVal - kVal;
    let res = 1n;
    for (let i = 1n; i <= kVal; i++) {
        res = (res * (nVal - kVal + i)) / i;
    }
    return res;
}

function combBigInt(nVal, kVal) {
    if (kVal < 0n || kVal > nVal) return 0n;
    if (kVal === 0n || kVal === nVal) return 1n;
    if (kVal > nVal / 2n) kVal = nVal - kVal;
    let res = 1n;
    for (let i = 1n; i <= kVal; i++) {
        res = (res * (nVal - kVal + i)) / i;
    }
    return res;
}

export function evaluateNewtonBinomialBigInt(x, y, n) {
    let sum = 0n;
    const xBig = BigInt(x);
    const yBig = BigInt(y);
    const nBig = BigInt(n);

    for (let k = 0n; k <= nBig; k++) {
        const coef = combBigInt(nBig, k);
        const sign = (k % 2n === 0n) ? 1n : -1n;
        const xTerm = xBig ** (nBig - k);
        const yTerm = yBig ** k;
        sum += coef * sign * xTerm * yTerm;
    }
    return sum;
}

function parseExactDecimal(val) {
    const str = String(val).trim();
    const m = /^([+-]?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(str);
    if (!m) return null;
    const sign = m[1] === '-' ? -1n : 1n;
    const intPart = m[2];
    const fracPart = m[3] || '';
    const expPart = m[4] ? parseInt(m[4], 10) : 0;
    const digitsStr = (intPart + fracPart).replace(/^0+/, '') || '0';
    const rawScale = fracPart.length - expPart;
    if (rawScale < 0) {
        return { mantissa: sign * BigInt(digitsStr) * (10n ** BigInt(-rawScale)), scale: 0 };
    }
    return { mantissa: sign * BigInt(digitsStr), scale: rawScale };
}

function scaleBigIntToNumber(bigVal, decimalPlaces) {
    if (bigVal === 0n) return 0;
    if (decimalPlaces <= 0) {
        return Number(bigVal * (10n ** BigInt(-decimalPlaces)));
    }
    const neg = bigVal < 0n;
    const absStr = (neg ? -bigVal : bigVal).toString();
    const sig = absStr.slice(0, 20);
    const mant = sig.length > 1 ? `${sig[0]}.${sig.slice(1)}` : sig;
    const exp = (absStr.length - 1) - decimalPlaces;
    return Number(`${neg ? '-' : ''}${mant}e${exp}`);
}

export function evaluateNewtonBinomial(x, y, n) {
    if (isNaN(x) || isNaN(y) || isNaN(n)) return NaN;
    if (n === 0) return 1;
    if (x === y) return n > 0 ? 0 : (n === 0 ? 1 : Infinity);
    if (!isFinite(x) || !isFinite(y)) return Math.pow(x - y, n);

    if (n < 0 && Number.isInteger(n)) {
        const positiveVal = evaluateNewtonBinomial(x, y, -n);
        return 1 / positiveVal;
    }

    if (!Number.isInteger(n)) {
        return Math.pow(x - y, n);
    }

    const absSum = Math.abs(x) + Math.abs(y);
    const diff = Math.abs(x - y);
    const floatSafe = Math.pow(absSum, n) <= 9e15 && (n + 1) * Math.pow(absSum / diff, n) <= 1e3;

    if (!floatSafe) {
        if (Number.isSafeInteger(x) && Number.isSafeInteger(y)) {
            try {
                return Number(evaluateNewtonBinomialBigInt(BigInt(x), BigInt(y), BigInt(n)));
            } catch (e) {
                return Math.pow(x - y, n);
            }
        }
        if (n <= 200) {
            const px = parseExactDecimal(x);
            const py = parseExactDecimal(y);
            if (px && py && Math.abs(px.scale - py.scale) <= 100) {
                try {
                    const targetScale = Math.max(px.scale, py.scale);
                    const xInt = px.mantissa * (10n ** BigInt(targetScale - px.scale));
                    const yInt = py.mantissa * (10n ** BigInt(targetScale - py.scale));
                    const bigRes = evaluateNewtonBinomialBigInt(xInt, yInt, BigInt(n));
                    return scaleBigIntToNumber(bigRes, targetScale * n);
                } catch (e) {
                    return Math.pow(x - y, n);
                }
            }
        }
        return Math.pow(x - y, n);
    }

    let sum = 0;
    for (let k = 0; k <= n; k++) {
        const coef = Number(binomial(n, k));
        const term = coef * Math.pow(x, n - k) * Math.pow(-1, k) * Math.pow(y, k);
        sum += term;
    }
    return sum;
}

export function computeBinomialDerivY(x, y, n, k = 1) {
    let sum = 0;
    const start = Math.max(1, k);
    for (let i = start; i <= n; i++) {
        const coef = Number(binomial(n, i));
        sum += coef * Math.pow(x, n - i) * Math.pow(-1, i) * i * Math.pow(y, i - 1);
    }
    return sum;
}

function gl16Panel(a, b) {
    const halfLength = (b - a) / 2;
    const midPoint = (b + a) / 2;
    let sum = 0;
    for (let i = 0; i < 16; i++) {
        const t = halfLength * GAUSS_NODES_16[i] + midPoint;
        const val = (t <= 0) ? 1.0 : Math.exp(t * Math.log(t));
        sum += GAUSS_WEIGHTS_16[i] * val;
    }
    return halfLength * sum;
}

export function integralXPowerX(x) {
    if (x <= 0) return 0;
    const upper = Math.min(x, 1.0);
    const cuts = [0];
    for (let k = 17; k >= 1; k--) {
        cuts.push(upper * Math.pow(0.15, k));
    }
    cuts.push(upper);
    if (x > 1.0) {
        const nUnif = Math.max(1, Math.ceil((x - 1.0) / 0.5));
        const step = (x - 1.0) / nUnif;
        for (let j = 1; j < nUnif; j++) {
            cuts.push(1.0 + j * step);
        }
        cuts.push(x);
    }
    let total = 0;
    for (let c = 0; c < cuts.length - 1; c++) {
        if (cuts[c + 1] > cuts[c]) {
            total += gl16Panel(cuts[c], cuts[c + 1]);
        }
    }
    return total;
}

export function tanhSinhQuadrature(x, h = 0.05, maxK = 80) {
    if (x <= 0) return 0;
    const halfX = x / 2.0;
    let total = 0;
    for (let k = -maxK; k <= maxK; k++) {
        const u = k * h;
        const sinhU = Math.sinh(u);
        const coshU = Math.cosh(u);
        const arg = (Math.PI / 2.0) * sinhU;
        if (Math.abs(arg) > 30) continue;
        const coshArg = Math.cosh(arg);
        const tanhArg = Math.tanh(arg);
        const t = halfX * (1.0 + tanhArg);
        if (t <= 0 || t >= x) continue;
        const dtDu = halfX * (Math.PI / 2.0) * coshU / (coshArg * coshArg);
        const fVal = Math.exp(t * Math.log(t));
        total += fVal * dtDu;
    }
    return total * h;
}

export function generatePascalTriangle(maxN = 10) {
    const triangle = [];
    for (let n = 0; n <= maxN; n++) {
        const row = [];
        for (let k = 0; k <= n; k++) {
            row.push(binomial(n, k));
        }
        triangle.push(row);
    }
    return triangle;
}
