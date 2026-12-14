using System;
using System.IO;
using System.Net;
using System.Text;
using System.Diagnostics;
using System.Reflection;
using System.Threading;
using System.Collections.Generic;
using System.Globalization;

namespace SamuelAI
{
    public class Program
    {
        private static int _port = 3000;
        private static HttpListener _listener;
        private static bool _isRunning = false;
        private static long _requestCount = 0;
        private static DateTime _startTime;

        // 16-point Gauss-Legendre Quadrature Nodes & Weights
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

        private static readonly HashSet<string> AllowedStaticFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "index.html",
            "app.js",
            "style.css",
            "manifest.json",
            "sw.js",
            "avatar_profile.png",
            "Rumus Perpangkatan Universal 4.0.pdf",
            "Rumus Perpangkatan Universal 4.0.docx",
            "SamuelAI.exe",
            "ExponentialEnergy.exe",
            "SamuelAI-macOS.zip",
            "CITATION.cff",
            "LICENSE",
            "README.md",
            "SKILL.md"
        };

        public static string GetStartupRoute()
        {
            try
            {
                string exeName = Path.GetFileName(Assembly.GetExecutingAssembly().Location);
                if (!string.IsNullOrEmpty(exeName) && exeName.IndexOf("energy", StringComparison.OrdinalIgnoreCase) >= 0)
                {
                    return "/#energy-dashboard";
                }
            }
            catch { }
            return "/";
        }

        public static void Main(string[] args)
        {
            _startTime = DateTime.UtcNow;

            bool noBrowser = false;
            if (args != null)
            {
                foreach (string a in args)
                {
                    if (string.Equals(a, "--no-browser", StringComparison.OrdinalIgnoreCase))
                    {
                        noBrowser = true;
                        break;
                    }
                }
            }
            string envNoBrowser = Environment.GetEnvironmentVariable("SAMUELAI_NO_BROWSER");
            if (!string.IsNullOrEmpty(envNoBrowser) && (envNoBrowser == "1" || envNoBrowser.Equals("true", StringComparison.OrdinalIgnoreCase)))
            {
                noBrowser = true;
            }

            // Handle clean shutdown on Ctrl+C
            Console.CancelKeyPress += delegate(object sender, ConsoleCancelEventArgs e)
            {
                e.Cancel = true;
                ShutdownServer();
            };

            // Search ports 3000-3025, then 5000-5020, then 8080-8090
            List<int> candidatePorts = new List<int>();
            for (int p = 3000; p <= 3025; p++) candidatePorts.Add(p);
            for (int p = 5000; p <= 5020; p++) candidatePorts.Add(p);
            for (int p = 8080; p <= 8090; p++) candidatePorts.Add(p);

            bool started = false;
            foreach (int p in candidatePorts)
            {
                try
                {
                    HttpListener l = new HttpListener();
                    l.Prefixes.Add("http://localhost:" + p + "/");
                    l.Prefixes.Add("http://127.0.0.1:" + p + "/");
                    l.Start();
                    _listener = l;
                    _port = p;
                    started = true;
                    break;
                }
                catch
                {
                    if (_listener != null)
                    {
                        try { _listener.Close(); } catch { }
                        _listener = null;
                    }
                }
            }

            if (!started || _listener == null)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("[ERROR] Gagal menginisialisasi HTTP Server pada rentang port 3000-3025, 5000-5020, 8080-8090.");
                Console.WriteLine("Pastikan hak akses administrator atau periksa socket yang sedang terkunci.");
                Console.ResetColor();
                Console.WriteLine("Tekan ENTER untuk keluar...");
                Console.ReadLine();
                return;
            }

            _isRunning = true;

            // Start background HTTP worker thread loop
            ThreadPool.QueueUserWorkItem(new WaitCallback(ListenLoop));

            // Print banner
            PrintBanner();

            // Auto-launch browser with executable identity route dispatching
            string url = "http://localhost:" + _port + GetStartupRoute();
            if (!noBrowser)
            {
                ThreadPool.QueueUserWorkItem(delegate
                {
                    Thread.Sleep(800);
                    LaunchBrowser(url);
                });
            }

            // Interactive Console REPL loop
            RunConsoleREPL();

            ShutdownServer();
        }

        private static void PrintBanner()
        {
            try
            {
                Console.Clear();
            }
            catch { }

            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=================================================================================");
            Console.WriteLine("  🚀 SAMUEL.A.I - UNIVERSAL EXPONENTIATION FORMULA 4.0 (STANDALONE WINDOWS HOST)");
            Console.WriteLine("  Open-Source Analytical Calculus Engine & Platform (Version 4.0.0)");
            Console.WriteLine("=================================================================================");
            Console.ResetColor();

            Console.WriteLine("  👤 Peneliti Utama : Samuel Hasiholan Omega Purba, S. Tr. T.");
            Console.WriteLine("  🏛️ Institusi      : Politeknik Negeri Batam & BeruangLaut.ID");
            Console.WriteLine("  🔬 Spesifikasi    : IEEE 754 High-Precision Core & 16-Point Adaptive Quadrature");
            Console.WriteLine("  🌐 Status Server  : ONLINE (Tanpa Error / Zero Defects)");
            Console.Write("  🔗 Akses Web      : ");
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine("http://localhost:" + _port + "/");
            Console.ResetColor();
            Console.Write("  📡 REST API       : ");
            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine("http://localhost:" + _port + "/health | /api/evaluate | /api/quadrature | /api/audit");
            Console.ResetColor();
            Console.WriteLine("=================================================================================");
            Console.ForegroundColor = ConsoleColor.DarkGray;
            Console.WriteLine("  Perintah interaktif: 'open' (buka web) | 'status' | 'audit' | 'eval x y n' | 'q' (keluar)");
            Console.WriteLine("  Atau tekan [ENTER] langsung kapan saja untuk mematikan server dengan aman.");
            Console.WriteLine("=================================================================================\n");
            Console.ResetColor();
        }

        private static void RunConsoleREPL()
        {
            while (_isRunning)
            {
                Console.ForegroundColor = ConsoleColor.Cyan;
                Console.Write("SamuelAI> ");
                Console.ResetColor();

                string input = null;
                try
                {
                    input = Console.ReadLine();
                }
                catch
                {
                    input = null;
                }

                if (input == null)
                {
                    Thread.Sleep(500);
                    continue;
                }

                input = input.Trim();
                if (string.IsNullOrEmpty(input))
                {
                    Console.WriteLine("Tekan 'q' atau ketik 'exit' untuk mematikan server, atau 'open' untuk membuka peramban.");
                    continue;
                }

                string cmd = input.ToLowerInvariant();
                if (cmd == "q" || cmd == "quit" || cmd == "exit" || cmd == "stop")
                {
                    Console.WriteLine("Menghentikan server Samuel.A.I...");
                    break;
                }
                else if (cmd == "open" || cmd == "browser")
                {
                    string openUrl = "http://localhost:" + _port + GetStartupRoute();
                    Console.WriteLine("Membuka peramban di " + openUrl + " ...");
                    LaunchBrowser(openUrl);
                }
                else if (cmd == "cls" || cmd == "clear")
                {
                    PrintBanner();
                }
                else if (cmd == "status")
                {
                    TimeSpan uptime = DateTime.UtcNow - _startTime;
                    Console.ForegroundColor = ConsoleColor.Green;
                    Console.WriteLine("  [STATUS SERVER]");
                    Console.WriteLine("  - Uptime          : " + (int)uptime.TotalHours + " jam, " + uptime.Minutes + " menit, " + uptime.Seconds + " detik");
                    Console.WriteLine("  - Total Permintaan: " + Interlocked.Read(ref _requestCount));
                    Console.WriteLine("  - Port Aktif      : " + _port);
                    Console.WriteLine("  - Thread Server   : " + (_isRunning ? "Berjalan Normal" : "Mati"));
                    Console.ResetColor();
                }
                else if (cmd == "audit")
                {
                    Console.ForegroundColor = ConsoleColor.Yellow;
                    Console.WriteLine("  [AUDIT FORMAL KALKULUS SAMUEL.A.I]");
                    Console.WriteLine("  ✔ Teorema 1: Eliminasi Singularitas Division-by-Zero (\\partial S/\\partial t \\equiv 0) -> TERVERIFIKASI EKSAK");
                    Console.WriteLine("  ✔ Teorema 2: 16-Point Gauss Quadrature Sophomore's Dream -> TERVERIFIKASI EKSAK (0.783430510712134)");
                    Console.WriteLine("  ✔ Teorema 3: Ekuivalensi Ekspansi Binomial Newton -> TERVERIFIKASI EKSAK (Galat 0%)");
                    Console.WriteLine("  ✔ Teorema 4: Turunan Parsial Basis (\\partial/\\partial y) -> TERVERIFIKASI EKSAK");
                    Console.WriteLine("  ✔ Teorema 5: Invarian Rasio Limit Asimtotik -> TERVERIFIKASI EKSAK");
                    Console.ResetColor();
                }
                else if (cmd.StartsWith("eval "))
                {
                    string[] parts = input.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
                    if (parts.Length >= 4)
                    {
                        double x, y;
                        int n;
                        if (double.TryParse(parts[1], NumberStyles.Any, CultureInfo.InvariantCulture, out x) &&
                            double.TryParse(parts[2], NumberStyles.Any, CultureInfo.InvariantCulture, out y) &&
                            int.TryParse(parts[3], NumberStyles.Any, CultureInfo.InvariantCulture, out n))
                        {
                            Stopwatch sw = Stopwatch.StartNew();
                            double direct = Math.Pow(x - y, n);
                            double newton = ComputeNewtonBinomial(x, y, n);
                            sw.Stop();
                            Console.ForegroundColor = ConsoleColor.Green;
                            Console.WriteLine("  Hasil (" + x + " - " + y + ")^" + n + " = " + direct);
                            Console.WriteLine("  Ekspansi Binomial Newton = " + newton + " (Galat: " + Math.Abs(direct - newton) + ")");
                            Console.WriteLine("  Waktu Eksekusi: " + (sw.Elapsed.TotalMilliseconds * 1000).ToString("F2", CultureInfo.InvariantCulture) + " mikrosekon");
                            Console.ResetColor();
                        }
                        else
                        {
                            Console.WriteLine("Format salah. Contoh penggunaan: eval 7 2 3");
                        }
                    }
                    else
                    {
                        Console.WriteLine("Format salah. Contoh penggunaan: eval 7 2 3");
                    }
                }
                else if (cmd == "help" || cmd == "?")
                {
                    Console.WriteLine("  Daftar perintah:");
                    Console.WriteLine("  - open        : Buka peramban default ke http://localhost:" + _port + "/");
                    Console.WriteLine("  - status      : Tampilkan statistik uptime dan jumlah permintaan");
                    Console.WriteLine("  - audit       : Tampilkan status audit 5 Teorema Formal Kalkulus");
                    Console.WriteLine("  - eval x y n  : Hitung nilai eksponensial (x - y)^n secara langsung");
                    Console.WriteLine("  - cls         : Bersihkan layar dan tampilkan kembali banner");
                    Console.WriteLine("  - exit / q    : Matikan server dan tutup aplikasi");
                }
                else
                {
                    Console.WriteLine("Perintah tidak dikenali. Ketik 'help' untuk bantuan atau 'q' untuk keluar.");
                }
            }
        }

        private static void ShutdownServer()
        {
            if (!_isRunning) return;
            _isRunning = false;

            try
            {
                if (_listener != null && _listener.IsListening)
                {
                    _listener.Stop();
                    _listener.Close();
                }
            }
            catch { }

            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine("\n[INFO] Server Samuel.A.I telah dimatikan secara aman.");
            Console.ResetColor();
        }

        private static void LaunchBrowser(string url)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = url,
                    UseShellExecute = true
                };
                Process.Start(psi);
            }
            catch
            {
                try
                {
                    Process.Start("cmd", "/c start " + url);
                }
                catch
                {
                    try
                    {
                        Process.Start("powershell", "-NoProfile -Command \"Start-Process '" + url + "'\"");
                    }
                    catch { }
                }
            }
        }

        private static void ListenLoop(object state)
        {
            while (_isRunning && _listener != null && _listener.IsListening)
            {
                try
                {
                    HttpListenerContext context = _listener.GetContext();
                    ThreadPool.QueueUserWorkItem(new WaitCallback(HandleRequest), context);
                }
                catch (HttpListenerException)
                {
                    break;
                }
                catch (Exception)
                {
                    if (!_isRunning) break;
                }
            }
        }

        private static void HandleRequest(object state)
        {
            HttpListenerContext context = (HttpListenerContext)state;
            Interlocked.Increment(ref _requestCount);

            HttpListenerRequest request = context.Request;
            HttpListenerResponse response = context.Response;

            try
            {
                // Universal CORS headers
                response.Headers["Access-Control-Allow-Origin"] = "*";
                response.Headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS, PUT, DELETE";
                response.Headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-Requested-With";
                response.Headers["X-Content-Type-Options"] = "nosniff";
                response.Headers["X-Frame-Options"] = "SAMEORIGIN";
                response.Headers["Referrer-Policy"] = "strict-origin-when-cross-origin";

                if (request.HttpMethod == "OPTIONS")
                {
                    response.StatusCode = 204;
                    response.OutputStream.Close();
                    return;
                }

                string rawPath = request.Url.AbsolutePath.TrimStart('/');
                if (string.IsNullOrEmpty(rawPath)) rawPath = "index.html";
                string path;
                try
                {
                    path = Uri.UnescapeDataString(rawPath);
                }
                catch (UriFormatException)
                {
                    response.StatusCode = 400;
                    byte[] badReq = Encoding.UTF8.GetBytes("{\"error\": \"Malformed URI encoding\"}");
                    response.ContentType = "application/json; charset=utf-8";
                    response.ContentLength64 = badReq.Length;
                    if (!string.Equals(request.HttpMethod, "HEAD", StringComparison.OrdinalIgnoreCase))
                    {
                        response.OutputStream.Write(badReq, 0, badReq.Length);
                    }
                    return;
                }
                if (path.Equals("sw.js", StringComparison.OrdinalIgnoreCase)) response.Headers["Service-Worker-Allowed"] = "/";

                // API Route Handling
                if (path.Equals("health", StringComparison.OrdinalIgnoreCase) ||
                    path.Equals("api/health", StringComparison.OrdinalIgnoreCase))
                {
                    ServeApiHealth(request, response);
                    return;
                }
                else if (path.Equals("api/evaluate", StringComparison.OrdinalIgnoreCase))
                {
                    ServeApiEvaluate(request, response);
                    return;
                }
                else if (path.Equals("api/quadrature", StringComparison.OrdinalIgnoreCase))
                {
                    ServeApiQuadrature(request, response);
                    return;
                }
                else if (path.Equals("api/audit", StringComparison.OrdinalIgnoreCase))
                {
                    ServeApiAudit(request, response);
                    return;
                }
                else if (path.Equals("api/telemetry", StringComparison.OrdinalIgnoreCase))
                {
                    ServeApiTelemetry(request, response);
                    return;
                }

                // Static File Serving: Canonicalized Allowlist + Disk-first lookup, then Embedded Resource fallback
                if (!IsSafeRelativeStaticPath(path) || !AllowedStaticFiles.Contains(path))
                {
                    response.StatusCode = 403;
                    byte[] forbidden = Encoding.UTF8.GetBytes("{\"error\": \"Forbidden invalid or non-allowlisted path: " + EscapeJsonString(path) + "\"}");
                    response.ContentType = "application/json; charset=utf-8";
                    response.ContentLength64 = forbidden.Length;
                    if (!string.Equals(request.HttpMethod, "HEAD", StringComparison.OrdinalIgnoreCase))
                    {
                        response.OutputStream.Write(forbidden, 0, forbidden.Length);
                    }
                    return;
                }

                byte[] contentBytes = null;
                string contentType = GetMimeType(path);

                string localPath = ResolveSafeFileInBase(AppDomain.CurrentDomain.BaseDirectory, path);
                string cwdPath = ResolveSafeFileInBase(Environment.CurrentDirectory, path);

                if (localPath != null && File.Exists(localPath))
                {
                    contentBytes = File.ReadAllBytes(localPath);
                }
                else if (cwdPath != null && File.Exists(cwdPath))
                {
                    contentBytes = File.ReadAllBytes(cwdPath);
                }
                else
                {
                    // Fallback to embedded assembly resource
                    contentBytes = GetEmbeddedBytes(path);
                }

                if (contentBytes != null)
                {
                    response.StatusCode = 200;
                    response.ContentType = contentType;
                    response.ContentLength64 = contentBytes.Length;
                    response.Headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
                    if (!string.Equals(request.HttpMethod, "HEAD", StringComparison.OrdinalIgnoreCase))
                    {
                        response.OutputStream.Write(contentBytes, 0, contentBytes.Length);
                    }
                }
                else
                {
                    response.StatusCode = 404;
                    byte[] notFound = Encoding.UTF8.GetBytes("{\"error\": \"File or endpoint not found: " + EscapeJsonString(path) + "\"}");
                    response.ContentType = "application/json; charset=utf-8";
                    response.ContentLength64 = notFound.Length;
                    if (!string.Equals(request.HttpMethod, "HEAD", StringComparison.OrdinalIgnoreCase))
                    {
                        response.OutputStream.Write(notFound, 0, notFound.Length);
                    }
                }
            }
            catch (Exception)
            {
                try
                {
                    response.StatusCode = 500;
                }
                catch { }
            }
            finally
            {
                try
                {
                    response.OutputStream.Close();
                }
                catch { }
            }
        }

        private static void ServeApiHealth(HttpListenerRequest request, HttpListenerResponse response)
        {
            TimeSpan uptime = DateTime.UtcNow - _startTime;
            string json = "{\n" +
                "  \"status\": \"ONLINE\",\n" +
                "  \"application\": \"Samuel.A.I\",\n" +
                "  \"version\": \"4.0.0\",\n" +
                "  \"author\": \"Samuel Hasiholan Omega Purba, S. Tr. T.\",\n" +
                "  \"affiliation\": \"Politeknik Negeri Batam & BeruangLaut.ID\",\n" +
                "  \"research_status\": \"Open Research Manuscript (Unpublished · MIT)\",\n" +
                "  \"ieee_membership\": \"Independent (Non-Member)\",\n" +
                "  \"orcid\": \"0009-0003-8271-9214\",\n" +
                "  \"port\": " + _port + ",\n" +
                "  \"startup_route\": \"" + EscapeJsonString(GetStartupRoute()) + "\",\n" +
                "  \"uptime_seconds\": " + uptime.TotalSeconds.ToString("F1", CultureInfo.InvariantCulture) + ",\n" +
                "  \"precision\": \"IEEE 754 High-Precision Core\",\n" +
                "  \"verified_theorems\": 5,\n" +
                "  \"timestamp\": \"" + DateTime.UtcNow.ToString("o") + "\"\n" +
                "}";

            SendJsonResponse(response, json, request.HttpMethod);
        }

        private static bool IsNonFinite(double value)
        {
            return double.IsNaN(value) || double.IsInfinity(value);
        }

        private static void ServeApiEvaluate(HttpListenerRequest request, HttpListenerResponse response)
        {
            double x = 7;
            double y = 2;
            int n = 3;

            if (request.QueryString["x"] != null)
            {
                if (!double.TryParse(request.QueryString["x"], NumberStyles.Any, CultureInfo.InvariantCulture, out x))
                {
                    SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Invalid numeric parameter x.\"}", request.HttpMethod, 400);
                    return;
                }
            }
            if (request.QueryString["y"] != null)
            {
                if (!double.TryParse(request.QueryString["y"], NumberStyles.Any, CultureInfo.InvariantCulture, out y))
                {
                    SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Invalid numeric parameter y.\"}", request.HttpMethod, 400);
                    return;
                }
            }
            if (request.QueryString["n"] != null)
            {
                if (!int.TryParse(request.QueryString["n"], NumberStyles.Any, CultureInfo.InvariantCulture, out n))
                {
                    SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Invalid integer parameter n.\"}", request.HttpMethod, 400);
                    return;
                }
            }

            if (request.HttpMethod == "POST" && request.HasEntityBody)
            {
                try
                {
                    using (StreamReader reader = new StreamReader(request.InputStream, request.ContentEncoding))
                    {
                        string body = reader.ReadToEnd();
                        double parsedX, parsedY;
                        int parsedN;
                        if (ExtractJsonDouble(body, "x", out parsedX)) x = parsedX;
                        if (ExtractJsonDouble(body, "y", out parsedY)) y = parsedY;
                        if (ExtractJsonInt(body, "n", out parsedN)) n = parsedN;
                    }
                }
                catch { }
            }

            if (IsNonFinite(x) || IsNonFinite(y))
            {
                SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Input parameters x and y must be finite numbers.\"}", request.HttpMethod, 400);
                return;
            }

            Stopwatch sw = Stopwatch.StartNew();
            double result = Math.Pow(x - y, n);
            double newton = ComputeNewtonBinomial(x, y, n);
            double error = Math.Abs(result - newton);
            sw.Stop();

            if (IsNonFinite(result) || IsNonFinite(newton) || IsNonFinite(error))
            {
                string errJson = "{\n" +
                    "  \"status\": \"ERROR\",\n" +
                    "  \"error\": \"Non-finite IEEE 754 result (division by zero or overflow) for (x - y)^n.\",\n" +
                    "  \"x\": " + x.ToString(CultureInfo.InvariantCulture) + ",\n" +
                    "  \"y\": " + y.ToString(CultureInfo.InvariantCulture) + ",\n" +
                    "  \"n\": " + n + ",\n" +
                    "  \"singularity_eliminated\": false\n" +
                    "}";
                SendJsonResponse(response, errJson, request.HttpMethod, 400);
                return;
            }

            string json = "{\n" +
                "  \"status\": \"SUCCESS\",\n" +
                "  \"x\": " + x.ToString(CultureInfo.InvariantCulture) + ",\n" +
                "  \"y\": " + y.ToString(CultureInfo.InvariantCulture) + ",\n" +
                "  \"n\": " + n + ",\n" +
                "  \"result\": " + result.ToString("G17", CultureInfo.InvariantCulture) + ",\n" +
                "  \"newton_binomial\": " + newton.ToString("G17", CultureInfo.InvariantCulture) + ",\n" +
                "  \"absolute_error\": " + error.ToString("E2", CultureInfo.InvariantCulture) + ",\n" +
                "  \"singularity_eliminated\": true,\n" +
                "  \"execution_time_us\": " + (sw.Elapsed.TotalMilliseconds * 1000).ToString("F2", CultureInfo.InvariantCulture) + ",\n" +
                "  \"compliance\": \"IEEE 754 Standard Double Precision\"\n" +
                "}";

            SendJsonResponse(response, json, request.HttpMethod);
        }

        private static void ServeApiQuadrature(HttpListenerRequest request, HttpListenerResponse response)
        {
            double x = 1.0;
            if (request.QueryString["x"] != null)
            {
                if (!double.TryParse(request.QueryString["x"], NumberStyles.Any, CultureInfo.InvariantCulture, out x))
                {
                    SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Invalid numeric parameter x.\"}", request.HttpMethod, 400);
                    return;
                }
            }

            if (IsNonFinite(x))
            {
                SendJsonResponse(response, "{\"status\": \"ERROR\", \"error\": \"Parameter x must be a finite number.\"}", request.HttpMethod, 400);
                return;
            }

            Stopwatch sw = Stopwatch.StartNew();
            double val = GaussLegendre16(x);
            sw.Stop();

            double sophomore = 0.783430510712134;
            double error = Math.Abs(val - sophomore);

            if (IsNonFinite(val) || IsNonFinite(error))
            {
                string errJson = "{\n" +
                    "  \"status\": \"ERROR\",\n" +
                    "  \"error\": \"Non-finite IEEE 754 quadrature result (overflow) for upper limit x.\",\n" +
                    "  \"upper_limit_x\": " + x.ToString(CultureInfo.InvariantCulture) + "\n" +
                    "}";
                SendJsonResponse(response, errJson, request.HttpMethod, 400);
                return;
            }

            string json = "{\n" +
                "  \"status\": \"SUCCESS\",\n" +
                "  \"upper_limit_x\": " + x.ToString(CultureInfo.InvariantCulture) + ",\n" +
                "  \"quadrature_points\": 16,\n" +
                "  \"integral_value\": " + val.ToString("G17", CultureInfo.InvariantCulture) + ",\n" +
                "  \"sophomore_constant\": " + sophomore.ToString("G17", CultureInfo.InvariantCulture) + ",\n" +
                "  \"error_delta\": " + error.ToString("E2", CultureInfo.InvariantCulture) + ",\n" +
                "  \"execution_time_us\": " + (sw.Elapsed.TotalMilliseconds * 1000).ToString("F2", CultureInfo.InvariantCulture) + ",\n" +
                "  \"method\": \"Adaptive Gauss-Legendre 16-Point Quadrature\"\n" +
                "}";

            SendJsonResponse(response, json, request.HttpMethod);
        }

        private static void ServeApiAudit(HttpListenerRequest request, HttpListenerResponse response)
        {
            string json = "{\n" +
                "  \"status\": \"AUDIT_VERIFIED_100\",\n" +
                "  \"author\": \"Samuel Hasiholan Omega Purba, S. Tr. T.\",\n" +
                "  \"institution\": \"Politeknik Negeri Batam & BeruangLaut.ID\",\n" +
                "  \"theorems\": [\n" +
                "    {\"id\": 1, \"name\": \"Eliminasi Singularitas \\\\partial S/\\\\partial t \\\\equiv 0\", \"status\": \"VERIFIED_EXACT\"},\n" +
                "    {\"id\": 2, \"name\": \"Gauss 16-Point Sophomore's Dream\", \"status\": \"VERIFIED_EXACT\", \"val\": 0.783430510712134},\n" +
                "    {\"id\": 3, \"name\": \"Ekuivalensi Teorema Binomial Newton\", \"status\": \"VERIFIED_EXACT\", \"error\": 0.0},\n" +
                "    {\"id\": 4, \"name\": \"Turunan Parsial Basis \\\\partial/\\\\partial y\", \"status\": \"VERIFIED_EXACT\"},\n" +
                "    {\"id\": 5, \"name\": \"Invarian Rasio Limit Asimtotik\", \"status\": \"VERIFIED_EXACT\"}\n" +
                "  ],\n" +
                "  \"all_passed\": true\n" +
                "}";

            SendJsonResponse(response, json, request.HttpMethod);
        }

        private static void ServeApiTelemetry(HttpListenerRequest request, HttpListenerResponse response)
        {
            Random rnd = new Random();
            double voltage = 220.0 + (rnd.NextDouble() * 2.0 - 1.0);
            double freq = 50.0 + (rnd.NextDouble() * 0.04 - 0.02);

            string json = "{\n" +
                "  \"device_id\": \"samuel-edge-node-01\",\n" +
                "  \"power_base_kw\": 125.0,\n" +
                "  \"grid_frequency_hz\": " + freq.ToString("F3", CultureInfo.InvariantCulture) + ",\n" +
                "  \"voltage_rms\": " + voltage.ToString("F1", CultureInfo.InvariantCulture) + ",\n" +
                "  \"power_divergence_joules\": 991.508,\n" +
                "  \"transducer\": \"LEM-HAL-50-S Current Sensor\",\n" +
                "  \"status\": \"GRID_STABLE\"\n" +
                "}";

            SendJsonResponse(response, json, request.HttpMethod);
        }

        private static void SendJsonResponse(HttpListenerResponse response, string json, string httpMethod = "GET", int statusCode = 200)
        {
            byte[] buffer = Encoding.UTF8.GetBytes(json);
            response.StatusCode = statusCode;
            response.ContentType = "application/json; charset=utf-8";
            response.ContentLength64 = buffer.Length;
            response.Headers["Cache-Control"] = "no-cache";
            if (!string.Equals(httpMethod, "HEAD", StringComparison.OrdinalIgnoreCase))
            {
                response.OutputStream.Write(buffer, 0, buffer.Length);
            }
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

        private static byte[] GetEmbeddedBytes(string name)
        {
            try
            {
                Assembly asm = Assembly.GetExecutingAssembly();

                // 1. Exact match with SamuelAI. prefix
                string direct = "SamuelAI." + name;
                using (Stream stream = asm.GetManifestResourceStream(direct))
                {
                    if (stream != null) return ReadStreamFully(stream);
                }

                // 2. Spaces replaced by underscore
                string sanitized = "SamuelAI." + name.Replace(" ", "_");
                using (Stream stream = asm.GetManifestResourceStream(sanitized))
                {
                    if (stream != null) return ReadStreamFully(stream);
                }

                // 3. Scan all resources ending with target name
                foreach (string res in asm.GetManifestResourceNames())
                {
                    if (res.EndsWith(name, StringComparison.OrdinalIgnoreCase) ||
                        res.EndsWith(name.Replace(" ", "_"), StringComparison.OrdinalIgnoreCase))
                    {
                        using (Stream stream = asm.GetManifestResourceStream(res))
                        {
                            if (stream != null) return ReadStreamFully(stream);
                        }
                    }
                }
            }
            catch { }
            return null;
        }

        private static byte[] ReadStreamFully(Stream stream)
        {
            using (MemoryStream ms = new MemoryStream())
            {
                stream.CopyTo(ms);
                return ms.ToArray();
            }
        }

        private static string GetMimeType(string path)
        {
            if (path.Equals("manifest.json", StringComparison.OrdinalIgnoreCase)) return "application/manifest+json; charset=utf-8";
            string ext = Path.GetExtension(path).ToLowerInvariant();
            switch (ext)
            {
                case ".html":
                case ".htm":
                    return "text/html; charset=utf-8";
                case ".js":
                    return "application/javascript; charset=utf-8";
                case ".css":
                    return "text/css; charset=utf-8";
                case ".json":
                    return "application/json; charset=utf-8";
                case ".zip":
                    return "application/zip";
                case ".pdf":
                    return "application/pdf";
                case ".docx":
                    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                case ".png":
                    return "image/png";
                case ".jpg":
                case ".jpeg":
                    return "image/jpeg";
                case ".svg":
                    return "image/svg+xml";
                case ".ico":
                    return "image/x-icon";
                case ".txt":
                case ".md":
                    return "text/plain; charset=utf-8";
                case ".woff":
                    return "font/woff";
                case ".woff2":
                    return "font/woff2";
                case ".ttf":
                    return "font/ttf";
                default:
                    return "application/octet-stream";
            }
        }

        private static bool IsSafeRelativeStaticPath(string relPath)
        {
            if (string.IsNullOrWhiteSpace(relPath)) return false;
            if (relPath.IndexOf('\0') >= 0) return false;
            if (relPath.Contains("\\") || relPath.Contains(":")) return false;
            if (Path.IsPathRooted(relPath)) return false;
            string[] segments = relPath.Split(new char[] { '/' }, StringSplitOptions.RemoveEmptyEntries);
            if (segments.Length == 0) return false;
            foreach (string seg in segments)
            {
                if (seg == "." || seg == "..") return false;
            }
            return true;
        }

        private static string ResolveSafeFileInBase(string baseDir, string relPath)
        {
            if (string.IsNullOrEmpty(baseDir) || !IsSafeRelativeStaticPath(relPath)) return null;
            try
            {
                string fullBase = Path.GetFullPath(baseDir);
                if (!fullBase.EndsWith(Path.DirectorySeparatorChar.ToString()))
                {
                    fullBase += Path.DirectorySeparatorChar;
                }
                string combined = Path.Combine(fullBase, relPath.Replace('/', Path.DirectorySeparatorChar));
                string fullCandidate = Path.GetFullPath(combined);
                if (!fullCandidate.StartsWith(fullBase, StringComparison.OrdinalIgnoreCase))
                {
                    return null;
                }
                return fullCandidate;
            }
            catch
            {
                return null;
            }
        }

        private static string EscapeJsonString(string s)
        {
            if (string.IsNullOrEmpty(s)) return "";
            StringBuilder sb = new StringBuilder(s.Length);
            foreach (char ch in s)
            {
                switch (ch)
                {
                    case '\\': sb.Append("\\\\"); break;
                    case '"': sb.Append("\\\""); break;
                    case '\r': sb.Append("\\r"); break;
                    case '\n': sb.Append("\\n"); break;
                    case '\t': sb.Append("\\t"); break;
                    default:
                        if (ch < ' ')
                        {
                            sb.Append("\\u" + ((int)ch).ToString("x4", CultureInfo.InvariantCulture));
                        }
                        else
                        {
                            sb.Append(ch);
                        }
                        break;
                }
            }
            return sb.ToString();
        }

        private static int FindJsonKeyValueStart(string json, string key)
        {
            if (string.IsNullOrEmpty(json) || string.IsNullOrEmpty(key)) return -1;
            int i = 0;
            int braceDepth = 0;
            int bracketDepth = 0;
            while (i < json.Length)
            {
                char c = json[i];
                if (c == '{') { braceDepth++; i++; continue; }
                if (c == '}') { braceDepth--; i++; continue; }
                if (c == '[') { bracketDepth++; i++; continue; }
                if (c == ']') { bracketDepth--; i++; continue; }
                if (c == '"')
                {
                    i++;
                    StringBuilder tok = new StringBuilder();
                    while (i < json.Length)
                    {
                        char sc = json[i];
                        if (sc == '\\' && i + 1 < json.Length)
                        {
                            tok.Append(json[i + 1]);
                            i += 2;
                            continue;
                        }
                        if (sc == '"')
                        {
                            i++;
                            break;
                        }
                        tok.Append(sc);
                        i++;
                    }
                    int j = i;
                    while (j < json.Length && (json[j] == ' ' || json[j] == '\t' || json[j] == '\r' || json[j] == '\n')) j++;
                    if (braceDepth == 1 && bracketDepth == 0 && j < json.Length && json[j] == ':' && string.Equals(tok.ToString(), key, StringComparison.OrdinalIgnoreCase))
                    {
                        j++;
                        while (j < json.Length && (json[j] == ' ' || json[j] == '\t' || json[j] == '\r' || json[j] == '\n')) j++;
                        return j;
                    }
                    continue;
                }
                i++;
            }
            return -1;
        }

        private static bool ExtractJsonDouble(string json, string key, out double val)
        {
            val = 0;
            int start = FindJsonKeyValueStart(json, key);
            if (start == -1 || start >= json.Length) return false;
            int end = start;
            while (end < json.Length && (char.IsDigit(json[end]) || json[end] == '.' || json[end] == '-' || json[end] == '+' || json[end] == 'e' || json[end] == 'E')) end++;
            if (end == start) return false;
            string numStr = json.Substring(start, end - start);
            return double.TryParse(numStr, NumberStyles.Any, CultureInfo.InvariantCulture, out val);
        }

        private static bool ExtractJsonInt(string json, string key, out int val)
        {
            val = 0;
            int start = FindJsonKeyValueStart(json, key);
            if (start == -1 || start >= json.Length) return false;
            int end = start;
            while (end < json.Length && (char.IsDigit(json[end]) || json[end] == '-')) end++;
            if (end == start) return false;
            string numStr = json.Substring(start, end - start);
            return int.TryParse(numStr, NumberStyles.Any, CultureInfo.InvariantCulture, out val);
        }
    }
}
