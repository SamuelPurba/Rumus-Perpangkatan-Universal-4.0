const { spawn } = require('child_process');
const http = require('http');

function tryParseJson(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

async function testEndpoint(port, path, method = 'GET', postData = null, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: port,
      path: path,
      method: method,
      headers: postData ? {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      } : {}
    };
    const req = http.request(options, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: buffer.toString('utf8'),
          buffer: buffer
        });
      });
    });
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error(`Request timeout after ${timeoutMs}ms for ${method} ${path}`));
    });
    req.on('error', (err) => reject(err));
    if (postData) req.write(postData);
    req.end();
  });
}

async function startHost(exeName, timeoutMs = 12000) {
  console.log(`🚀 Launching ${exeName} process (headless --no-browser)...`);
  const child = spawn(exeName, ['--no-browser'], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, SAMUELAI_NO_BROWSER: '1' }
  });

  let stdoutBuf = '';
  let boundPort = null;
  let exited = false;
  let exitDetail = '';
  let spawnError = null;

  child.once('error', (err) => { spawnError = err; });
  child.once('exit', (code, signal) => {
    exited = true;
    exitDetail = `code=${code}, signal=${signal}`;
  });

  child.stdout.on('data', (d) => {
    const text = d.toString();
    process.stdout.write(`[${exeName}] ` + text);
    stdoutBuf += text;
    const m = stdoutBuf.match(/http:\/\/localhost:(\d+)\//);
    if (m) boundPort = parseInt(m[1], 10);
  });
  child.stderr.on('data', (d) => process.stderr.write(`[${exeName} STDERR] ` + d.toString()));

  const startMs = Date.now();
  const deadline = startMs + timeoutMs;
  let lastErr = 'banner not emitted yet';

  while (Date.now() < deadline) {
    if (spawnError) {
      try { child.kill(); } catch {}
      throw new Error(`Failed to spawn ${exeName}: ${spawnError.message}`);
    }
    if (exited) {
      throw new Error(`${exeName} exited prematurely before becoming ready (${exitDetail})`);
    }
    const probePort = boundPort !== null ? boundPort : (Date.now() - startMs >= 3000 ? 3000 : null);
    if (probePort !== null) {
      try {
        const res = await testEndpoint(probePort, '/health', 'GET', null, 500);
        const json = tryParseJson(res.body);
        if (res.statusCode === 200 && json && json.status === 'ONLINE' && json.application === 'Samuel.A.I') {
          return { child, port: probePort };
        }
        lastErr = `HTTP ${res.statusCode}`;
      } catch (err) {
        lastErr = err.message || String(err);
      }
    }
    await new Promise((r) => setTimeout(r, 100));
  }

  try { child.kill(); } catch {}
  throw new Error(`${exeName} did not become ready on /health within ${timeoutMs}ms (boundPort=${boundPort}, lastErr=${lastErr})`);
}

async function stopHost(child, exeName) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  console.log(`Sending shutdown signal to ${exeName}...`);
  try { child.stdin.write('q\n'); } catch {}
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      try { child.kill(); } catch {}
      resolve();
    }, 1500);
    child.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
    if (child.exitCode !== null || child.signalCode !== null) {
      clearTimeout(timer);
      resolve();
    }
  });
}

async function run() {
  let passed = 0;
  let total = 0;
  let hasError = false;

  function assertTest(name, condition) {
    total++;
    if (condition) {
      passed++;
      console.log(` ✅ PASS: ${name}`);
    } else {
      console.error(` ❌ FAIL: ${name}`);
    }
  }

  let samHost = null;
  let energyHost = null;

  try {
    samHost = await startHost('SamuelAI.exe');
    const port = samHost.port;

    console.log(`\n--- VERIFYING LIVE SAMUELAI.EXE GOD-MODE ENDPOINTS (port ${port}) ---`);

    // 1. Health
    const health = await testEndpoint(port, '/health');
    const healthJson = JSON.parse(health.body);
    assertTest('GET /health returns 200 OK & ONLINE status & startup_route "/"',
      health.statusCode === 200 && healthJson.status === 'ONLINE' && healthJson.startup_route === '/');

    // 2. Index HTML
    const html = await testEndpoint(port, '/');
    assertTest('GET / returns 200 OK & Samuel.A.I index.html', html.statusCode === 200 && html.body.includes('Samuel.A.I'));
    assertTest('GET / enforces X-Content-Type-Options: nosniff', html.headers['x-content-type-options'] === 'nosniff');
    assertTest('GET / enforces X-Frame-Options: SAMEORIGIN', html.headers['x-frame-options'] === 'SAMEORIGIN');

    // 3. app.js
    const js = await testEndpoint(port, '/app.js');
    assertTest('GET /app.js returns 200 OK & JavaScript content', js.statusCode === 200 && js.headers['content-type'].includes('application/javascript'));

    // 4. style.css
    const css = await testEndpoint(port, '/style.css');
    assertTest('GET /style.css returns 200 OK & CSS content', css.statusCode === 200 && css.headers['content-type'].includes('text/css'));

    // 5. Evaluate GET
    const evalGet = await testEndpoint(port, '/api/evaluate?x=7&y=2&n=3');
    assertTest('GET /api/evaluate?x=7&y=2&n=3 returns result 125', evalGet.statusCode === 200 && evalGet.body.includes('"result": 125'));

    // 6. Evaluate POST (compact & multiline with embedded key-like string)
    const evalPost = await testEndpoint(port, '/api/evaluate', 'POST', JSON.stringify({ x: 10, y: 4, n: 4 }));
    assertTest('POST /api/evaluate returns result 1296', evalPost.statusCode === 200 && evalPost.body.includes('"result": 1296'));

    const evalPostTricky = await testEndpoint(
      port,
      '/api/evaluate',
      'POST',
      '{\n  "note": "\\"x\\":99",\n  "x": 10,\n  "y": 4,\n  "n": 4\n}'
    );
    assertTest('POST /api/evaluate handles multiline JSON & ignores embedded string keys',
      evalPostTricky.statusCode === 200 && evalPostTricky.body.includes('"result": 1296'));

    const evalPostNested = await testEndpoint(
      port,
      '/api/evaluate',
      'POST',
      '{"meta":{"x":999},"x":10,"y":4,"n":4}'
    );
    const evalPostNestedJson = JSON.parse(evalPostNested.body);
    assertTest('POST /api/evaluate ignores nested object keys and evaluates top-level x=10, y=4, n=4 -> 1296',
      evalPostNested.statusCode === 200 && evalPostNestedJson.result === 1296);

    // 7. Quadrature (unit & near-unit unshortcutted)
    const quad = await testEndpoint(port, '/api/quadrature?x=1.0');
    const quadJson = JSON.parse(quad.body);
    assertTest('GET /api/quadrature returns Sophomore constant 0.7834305107121344',
      quad.statusCode === 200 && Math.abs(quadJson.integral_value - 0.7834305107121344) < 1e-14);

    const quadNear = await testEndpoint(port, '/api/quadrature?x=0.9999999');
    const quadNearJson = JSON.parse(quadNear.body);
    assertTest('GET /api/quadrature?x=0.9999999 achieves < 1e-13 accuracy',
      quadNear.statusCode === 200 && Math.abs(quadNearJson.integral_value - 0.7834304107121344) < 1e-13);

    // 8. Audit
    const audit = await testEndpoint(port, '/api/audit');
    assertTest('GET /api/audit returns AUDIT_VERIFIED_100', audit.statusCode === 200 && audit.body.includes('AUDIT_VERIFIED_100'));

    // 9. Telemetry
    const telem = await testEndpoint(port, '/api/telemetry');
    assertTest('GET /api/telemetry returns edge node telemetry', telem.statusCode === 200 && telem.body.includes('samuel-edge-node-01'));

    // 10. PDF Asset
    const pdf = await testEndpoint(port, '/Rumus%20Perpangkatan%20Universal%204.0.pdf');
    assertTest('GET PDF Asset returns application/pdf & 200 OK', pdf.statusCode === 200 && pdf.headers['content-type'] === 'application/pdf');

    // 11. DOCX Asset
    const docx = await testEndpoint(port, '/Rumus%20Perpangkatan%20Universal%204.0.docx');
    const isPkDocx = docx.buffer.length > 4 && docx.buffer[0] === 0x50 && docx.buffer[1] === 0x4B;
    assertTest('GET DOCX Asset returns OOXML MIME, 200 OK & PK magic bytes',
      docx.statusCode === 200 &&
      docx.headers['content-type'] === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' &&
      isPkDocx);

    // 12. Avatar PNG Asset
    const avatar = await testEndpoint(port, '/avatar_profile.png');
    assertTest('GET avatar_profile.png returns image/png & 200 OK', avatar.statusCode === 200 && avatar.headers['content-type'] === 'image/png');

    // 13. PWA Manifest
    const manifest = await testEndpoint(port, '/manifest.json');
    assertTest('GET /manifest.json returns 200 OK & manifest content', manifest.statusCode === 200 && manifest.headers['content-type'].includes('json') && manifest.body.includes('standalone'));

    // 14. PWA Service Worker
    const sw = await testEndpoint(port, '/sw.js');
    assertTest('GET /sw.js returns 200 OK & Service-Worker-Allowed header', sw.statusCode === 200 && sw.headers['content-type'].includes('javascript') && sw.headers['service-worker-allowed'] === '/');

    // 15. macOS Application Bundle ZIP Asset
    const macZip = await testEndpoint(port, '/SamuelAI-macOS.zip');
    assertTest('GET /SamuelAI-macOS.zip returns application/zip & 200 OK', macZip.statusCode === 200 && macZip.headers['content-type'] === 'application/zip');

    // 16. Path Traversal Rejection
    const trav1 = await testEndpoint(port, '/%2e%2e%5cWindows%5cwin.ini');
    assertTest('Path traversal /%2e%2e%5cWindows%5cwin.ini rejected with 403/404',
      trav1.statusCode === 403 || trav1.statusCode === 404);

    const trav2 = await testEndpoint(port, '/C:/Windows/win.ini');
    assertTest('Rooted Windows path /C:/Windows/win.ini rejected with 403/404',
      trav2.statusCode === 403 || trav2.statusCode === 404);

    const badUri = await testEndpoint(port, '/%ZZ');
    assertTest('Malformed URI percent-encoding /%ZZ rejected with 400 Bad Request',
      badUri.statusCode === 400);

    const nonAllowlisted = await testEndpoint(port, '/Program.cs');
    assertTest('Non-allowlisted source path /Program.cs rejected with 403/404',
      nonAllowlisted.statusCode === 403 || nonAllowlisted.statusCode === 404);

    // 16b. Non-Finite / Singular API Edge Cases (Valid 400 JSON, zero raw Infinity/NaN)
    const evalZeroNeg = await testEndpoint(port, '/api/evaluate?x=0&y=0&n=-1');
    const evalZeroNegJson = tryParseJson(evalZeroNeg.body);
    assertTest('GET /api/evaluate?x=0&y=0&n=-1 returns 400 valid JSON with status ERROR',
      evalZeroNeg.statusCode === 400 && evalZeroNegJson !== null && evalZeroNegJson.status === 'ERROR');

    const evalPostZeroNeg = await testEndpoint(port, '/api/evaluate', 'POST', JSON.stringify({ x: 0, y: 0, n: -1 }));
    const evalPostZeroNegJson = tryParseJson(evalPostZeroNeg.body);
    assertTest('POST /api/evaluate {x:0,y:0,n:-1} returns 400 valid JSON with status ERROR',
      evalPostZeroNeg.statusCode === 400 && evalPostZeroNegJson !== null && evalPostZeroNegJson.status === 'ERROR');

    const evalInf = await testEndpoint(port, '/api/evaluate?x=Infinity&y=1&n=2');
    const evalInfJson = tryParseJson(evalInf.body);
    assertTest('GET /api/evaluate?x=Infinity&y=1&n=2 returns 400 valid JSON with status ERROR',
      evalInf.statusCode === 400 && evalInfJson !== null && evalInfJson.status === 'ERROR');

    const evalNaN = await testEndpoint(port, '/api/evaluate?x=NaN&y=1&n=2');
    const evalNaNJson = tryParseJson(evalNaN.body);
    assertTest('GET /api/evaluate?x=NaN&y=1&n=2 returns 400 valid JSON with status ERROR',
      evalNaN.statusCode === 400 && evalNaNJson !== null && evalNaNJson.status === 'ERROR');

    const quadInf = await testEndpoint(port, '/api/quadrature?x=Infinity');
    const quadInfJson = tryParseJson(quadInf.body);
    assertTest('GET /api/quadrature?x=Infinity returns 400 valid JSON with status ERROR',
      quadInf.statusCode === 400 && quadInfJson !== null && quadInfJson.status === 'ERROR');

    const quadNaN = await testEndpoint(port, '/api/quadrature?x=NaN');
    const quadNaNJson = tryParseJson(quadNaN.body);
    assertTest('GET /api/quadrature?x=NaN returns 400 valid JSON with status ERROR',
      quadNaN.statusCode === 400 && quadNaNJson !== null && quadNaNJson.status === 'ERROR');

    await stopHost(samHost.child, 'SamuelAI.exe');
    samHost = null;

    // 17. ExponentialEnergy.exe Sequential Verification
    energyHost = await startHost('ExponentialEnergy.exe');
    const ePort = energyHost.port;
    console.log(`\n--- VERIFYING LIVE EXPONENTIALENERGY.EXE ENDPOINTS (port ${ePort}) ---`);

    const eHealth = await testEndpoint(ePort, '/health');
    const eHealthJson = JSON.parse(eHealth.body);
    assertTest('ExponentialEnergy.exe GET /health returns startup_route "/#energy-dashboard"',
      eHealth.statusCode === 200 && eHealthJson.status === 'ONLINE' && eHealthJson.startup_route === '/#energy-dashboard');

    const eHtml = await testEndpoint(ePort, '/');
    assertTest('ExponentialEnergy.exe GET / returns 200 OK & Samuel.A.I index.html',
      eHtml.statusCode === 200 && eHtml.body.includes('Samuel.A.I'));

    const eDocx = await testEndpoint(ePort, '/Rumus%20Perpangkatan%20Universal%204.0.docx');
    const eIsPkDocx = eDocx.buffer.length > 4 && eDocx.buffer[0] === 0x50 && eDocx.buffer[1] === 0x4B;
    assertTest('ExponentialEnergy.exe GET DOCX Asset returns 200 OK & PK magic bytes',
      eDocx.statusCode === 200 && eIsPkDocx);

    console.log(`\n=========================================================================`);
    console.log(` 📊 LIVE HOST GOD-MODE VERIFICATION: ${passed}/${total} PASSED (${((passed/total)*100).toFixed(1)}%)`);
    console.log(`=========================================================================`);

  } catch (err) {
    hasError = true;
    console.error('Test execution error:', err);
  } finally {
    if (samHost) await stopHost(samHost.child, 'SamuelAI.exe');
    if (energyHost) await stopHost(energyHost.child, 'ExponentialEnergy.exe');
    process.exit(!hasError && passed === total ? 0 : 1);
  }
}

run();
