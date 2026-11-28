"""
Arbitrary-Precision & Complex Exponent Engine
Rumus Perpangkatan Universal 4.0
Author: Samuel Hasiholan Omega Purba, S. Tr. T.
"""

import cmath
import math
from decimal import Decimal, getcontext, localcontext
from typing import Union, List, Tuple

class ArbitraryPrecisionEngine:
    """
    Arbitrary-precision arithmetic and generalized complex exponent expansion.
    """
    
    def __init__(self, precision: int = 100):
        self.precision = precision
        getcontext().prec = precision

    def binomial_coefficient(self, n: int, k: int) -> int:
        """Exact integer binomial coefficient C(n, k)"""
        if k < 0 or k > n:
            return 0
        return math.comb(n, k)

    def evaluate_arbitrary_precision(self, x_str: str, y_str: str, n: int) -> Decimal:
        """
        Evaluate (x - y)^n with high decimal precision using Newton's binomial theorem.
        """
        if isinstance(n, bool) or not isinstance(n, int):
            raise ValueError("Exponent n must be an integer.")

        x = Decimal(x_str)
        y = Decimal(y_str)

        if n == 0:
            return Decimal(1)
        if x == y:
            if n < 0:
                raise ZeroDivisionError("Division by zero: (x - y)^n is undefined when x == y and n < 0.")
            return Decimal(0)

        m = abs(n)
        x_tuple = x.as_tuple()
        y_tuple = y.as_tuple()
        x_digits = len(x_tuple.digits)
        y_digits = len(y_tuple.digits)
        term_digits = m * max(x_digits, y_digits)

        min_exp = min(
            x_tuple.exponent if isinstance(x_tuple.exponent, int) else 0,
            y_tuple.exponent if isinstance(y_tuple.exponent, int) else 0
        )
        max_adj = max(x.adjusted() if x != 0 else 0, y.adjusted() if y != 0 else 0)
        diff_prec = max(self.precision, x_digits, y_digits, max(0, max_adj - min_exp) + 10) + 20

        with localcontext() as ctx:
            ctx.prec = diff_prec
            diff = abs(x - y)
            ratio = (abs(x) + abs(y)) / diff
            cancel_digits = m * max(0, ratio.adjusted() + 1) if ratio > 1 else 0

        work_prec = max(
            self.precision,
            term_digits,
            self.precision + cancel_digits + len(str(m + 1)) + 20
        )

        with localcontext() as ctx:
            ctx.prec = work_prec
            total = Decimal(0)
            for k in range(m + 1):
                coef = Decimal(self.binomial_coefficient(m, k))
                x_pow = Decimal(1) if (m - k == 0) else (x ** (m - k))
                y_pow = Decimal(1) if (k == 0) else (y ** k)
                sign = Decimal(1) if (k % 2 == 0) else Decimal(-1)
                total += coef * x_pow * sign * y_pow

            if n < 0:
                total = Decimal(1) / total

            ctx.prec = self.precision
            return +total

    @staticmethod
    def generalized_falling_factorial(alpha: complex, k: int) -> complex:
        """Falling factorial (alpha)_k = alpha * (alpha - 1) * ... * (alpha - k + 1)"""
        res = 1.0 + 0.0j
        for i in range(k):
            res *= (alpha - i)
        return res

    def evaluate_complex_exponent(self, x: complex, y: complex, alpha: complex, max_terms: int = 100) -> complex:
        """
        Generalized Binomial Theorem for Complex / Fractional Exponents (x - y)^alpha
        Valid when |y/x| < 1.
        (x - y)^alpha = x^alpha * sum_{k=0}^infty [(-1)^k * (alpha)_k / k!] * (y/x)^k
        """
        if abs(x) == 0:
            raise ValueError("Base x cannot be zero in complex expansion.")
        
        ratio = y / x
        if abs(ratio) >= 1.0 and abs(ratio) != 0:
            # Direct complex power fallback if outside unit disc
            return (x - y) ** alpha
            
        x_pow_alpha = x ** alpha
        abs_ratio = abs(ratio)
        eff_max = max_terms
        if 0.0 < abs_ratio < 1.0 and max_terms >= 100:
            needed = math.ceil(-37.0 / math.log(abs_ratio)) + 50
            eff_max = max(max_terms, min(200000, needed))

        term = 1.0 + 0.0j
        series_sum = term

        for k in range(1, eff_max):
            term *= ((k - 1 - alpha) / k) * ratio
            series_sum += term
            if abs(term) < 1e-16 * max(1.0, abs(series_sum)):
                break
        else:
            if eff_max > 1 and abs(term) >= 1e-12 * max(1.0, abs(series_sum)):
                return (x - y) ** alpha

        return x_pow_alpha * series_sum

    def compare_complex_evaluation(self, x: complex, y: complex, alpha: complex) -> dict:
        """Compare series expansion with direct complex exponentiation"""
        direct = (x - y) ** alpha
        series = self.evaluate_complex_exponent(x, y, alpha)
        error = abs(direct - series)
        rel_error = error / abs(direct) if abs(direct) > 0 else error
        return {
            "x": str(x),
            "y": str(y),
            "alpha": str(alpha),
            "direct_value": str(direct),
            "series_value": str(series),
            "absolute_error": error,
            "relative_error": rel_error,
            "status": "CONVERGED" if rel_error < 1e-10 else "APPROXIMATE"
        }
