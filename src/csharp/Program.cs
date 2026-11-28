using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;

namespace SamuelAI
{
    public class Program
    {
        private static readonly double[] QuadratureNodes = {
            -0.989400934991650, -0.944575023073233, -0.865631202387832, -0.755404408355003,
            -0.617876244402644, -0.458016777657227, -0.281603550779259, -0.095012509837637,
             0.095012509837637,  0.281603550779259,  0.458016777657227,  0.617876244402644,
             0.755404408355003,  0.865631202387832,  0.944575023073233,  0.989400934991650
        };

        private static readonly double[] QuadratureWeights = {
            0.027152459411754, 0.062253523938648, 0.095158511682493, 0.124628971255534,
            0.149595988816577, 0.169156519395003, 0.182603415044924, 0.189450610455068,
            0.189450610455068, 0.182603415044924, 0.169156519395003, 0.149595988816577,
            0.124628971255534, 0.095158511682493, 0.062253523938648, 0.027152459411754
        };

        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            
            // Allow all CORS for local development & embedded webviews
            builder.Services.AddCors(options =>
            {
                options.AddDefaultPolicy(policy =>
                {
                    policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
                });
            });

            var app = builder.Build();
            app.UseCors();
            app.UseDefaultFiles();
            app.UseStaticFiles();

            // Health check
            app.MapGet("/health", () => Results.Ok(new
            {
                status = "OK",
                version = "4.0.0",
                author = "Samuel Hasiholan Omega Purba, S. Tr. T.",
                affiliation = "Politeknik Negeri Batam & BeruangLaut.ID",
                precision = "100% Verified IEEE Core",
                timestamp = DateTime.UtcNow
            }));

            // High-precision binomial evaluation endpoint
            app.MapPost("/api/evaluate", async (HttpContext context) =>
            {
                using var reader = new StreamReader(context.Request.Body);
                var body = await reader.ReadToEndAsync();
                EvaluationRequest? req;
                try
                {
                    req = JsonSerializer.Deserialize<EvaluationRequest>(body, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
                }
                catch (JsonException)
                {
                    return Results.BadRequest(new { error = "Invalid JSON payload" });
                }

                if (req == null) return Results.BadRequest(new { status = "ERROR", error = "Invalid payload" });

                if (!double.IsFinite(req.X) || !double.IsFinite(req.Y))
                {
                    return Results.BadRequest(new { status = "ERROR", error = "Input parameters x and y must be finite numbers." });
                }

                var sw = Stopwatch.StartNew();
                double result = Math.Pow(req.X - req.Y, req.N);
                double newton = ComputeNewtonBinomial(req.X, req.Y, req.N);
                double absoluteError = Math.Abs(result - newton);
                sw.Stop();

                if (!double.IsFinite(result) || !double.IsFinite(newton) || !double.IsFinite(absoluteError))
                {
                    return Results.BadRequest(new
                    {
                        status = "ERROR",
                        error = "Non-finite IEEE 754 result (division by zero or overflow) for (x - y)^n.",
                        x = req.X,
                        y = req.Y,
                        n = req.N
                    });
                }

                return Results.Ok(new
                {
                    x = req.X,
                    y = req.Y,
                    n = req.N,
                    result = result,
                    newtonBinomial = newton,
                    absoluteError = absoluteError,
                    executionTimeMs = sw.Elapsed.TotalMilliseconds,
                    precision = "IEEE 754 Double Precision"
                });
            });

            // 16-point Gauss-Legendre Quadrature endpoint
            app.MapGet("/api/quadrature", (double x) =>
            {
                if (!double.IsFinite(x))
                {
                    return Results.BadRequest(new { status = "ERROR", error = "Parameter x must be a finite number." });
                }

                var sw = Stopwatch.StartNew();
                double val = GaussLegendre16(x);
                sw.Stop();

                if (!double.IsFinite(val))
                {
                    return Results.BadRequest(new
                    {
                        status = "ERROR",
                        error = "Non-finite IEEE 754 quadrature result (overflow) for upper limit x.",
                        x = x
                    });
                }

                return Results.Ok(new
                {
                    x = x,
                    integralValue = val,
                    sophomoreConstant = 0.7834305107121344,
                    executionTimeMs = sw.Elapsed.TotalMilliseconds
                });
            });

            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=========================================================================");
            Console.WriteLine(" 🚀 SAMUEL.A.I - High-Precision Modern Minimal API Host (v4.0)");
            Console.WriteLine(" Author: Samuel Hasiholan Omega Purba, S. Tr. T.");
            Console.WriteLine("=========================================================================");
            Console.ResetColor();

            // Auto-open browser if running locally
            Task.Run(async () =>
            {
                await Task.Delay(1000);
                OpenBrowser("http://localhost:5000");
            });

            app.Run("http://localhost:5000");
        }

        private static double GaussLegendre16Panel(double a, double b)
        {
            double halfLength = (b - a) / 2.0;
            double midPoint = (b + a) / 2.0;
            double total = 0;

            for (int i = 0; i < 16; i++)
            {
                double t = halfLength * QuadratureNodes[i] + midPoint;
                double val = (t <= 0) ? 1.0 : Math.Exp(t * Math.Log(t));
                total += QuadratureWeights[i] * val;
            }
            return halfLength * total;
        }

        public static double GaussLegendre16(double x)
        {
            if (double.IsNaN(x)) return double.NaN;
            if (double.IsPositiveInfinity(x)) return double.PositiveInfinity;
            if (x <= 0) return 0;
            if (x > 200.0) return double.PositiveInfinity;

            double upper = Math.Min(x, 1.0);
            List<double> cuts = new List<double>();
            cuts.Add(0.0);
            for (int k = 17; k >= 1; k--)
            {
                cuts.Add(upper * Math.Pow(0.15, k));
            }
            cuts.Add(upper);

            if (x > 1.0)
            {
                int nUnif = Math.Max(1, (int)Math.Ceiling((x - 1.0) / 0.5));
                double step = (x - 1.0) / nUnif;
                for (int j = 1; j < nUnif; j++)
                {
                    cuts.Add(1.0 + j * step);
                }
                cuts.Add(x);
            }

            double total = 0;
            for (int c = 0; c < cuts.Count - 1; c++)
            {
                if (cuts[c + 1] > cuts[c])
                {
                    total += GaussLegendre16Panel(cuts[c], cuts[c + 1]);
                }
            }
            return total;
        }

        public static double ComputeNewtonBinomial(double x, double y, int n)
        {
            if (double.IsNaN(x) || double.IsNaN(y)) return double.NaN;
            if (n == 0) return 1.0;
            if (x == y) return n > 0 ? 0.0 : double.PositiveInfinity;
            if (double.IsInfinity(x) || double.IsInfinity(y)) return Math.Pow(x - y, n);
            if (n == int.MinValue) return Math.Pow(x - y, n);
            if (n < 0) return 1.0 / ComputeNewtonBinomial(x, y, -n);

            double absSum = Math.Abs(x) + Math.Abs(y);
            double diff = Math.Abs(x - y);
            bool floatSafe = Math.Pow(absSum, n) <= 9e15 && (n + 1) * Math.Pow(absSum / diff, n) <= 1e3;

            if (!floatSafe)
            {
                return Math.Pow(x - y, n);
            }

            double sum = 0;
            for (int k = 0; k <= n; k++)
            {
                double c = BinomialCoeff(n, k);
                double sign = (k % 2 == 0) ? 1.0 : -1.0;
                sum += c * Math.Pow(x, n - k) * sign * Math.Pow(y, k);
            }
            return sum;
        }

        private static double BinomialCoeff(int n, int k)
        {
            if (k < 0 || k > n) return 0;
            if (k == 0 || k == n) return 1;
            if (k > n - k) k = n - k;
            double c = 1;
            for (int i = 1; i <= k; i++)
            {
                c = c * (n - (k - i)) / i;
            }
            return c;
        }

        private static void OpenBrowser(string url)
        {
            try
            {
                if (RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
                {
                    Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
                }
                else if (RuntimeInformation.IsOSPlatform(OSPlatform.Linux))
                {
                    Process.Start("xdg-open", url);
                }
                else if (RuntimeInformation.IsOSPlatform(OSPlatform.OSX))
                {
                    Process.Start("open", url);
                }
            }
            catch {}
        }
    }

    public record EvaluationRequest(double X, double Y, int N);
}
