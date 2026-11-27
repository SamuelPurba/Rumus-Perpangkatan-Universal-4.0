const { spawn } = require('child_process');
const http = require('http');

async function testEndpoint(path, method = 'GET', postData = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: postData ? {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      } : {}
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body: data });
      });
    });
    req.on('error', (err) => reject(err));
    if (postData) req.write(postData);
    req.end();
  });
}

async function run() {
  console.log('🚀 Launching SamuelAI.exe process...');
  const child = spawn('SamuelAI.exe', [], { stdio: ['pipe', 'pipe', 'pipe'] });
  
  child.stdout.on('data', (d) => process.stdout.write('[HOST] ' + d.toString()));
  child.stderr.on('data', (d) => process.stderr.write('[STDERR] ' + d.toString()));

  // Wait 1.5s for port binding
  await new Promise(r => setTimeout(r, 1500));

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

  try {
    console.log('\n--- VERIFYING LIVE SAMUELAI.EXE GOD-MODE ENDPOINTS ---');
    
    // 1. Health
    const health = await testEndpoint('/health');
    assertTest('GET /health returns 200 OK & ONLINE status', health.statusCode === 200 && health.body.includes('ONLINE'));
    
    // 2. Index HTML
    const html = await testEndpoint('/');
    assertTest('GET / returns 200 OK & Samuel.A.I index.html', html.statusCode === 200 && html.body.includes('Samuel.A.I'));
    assertTest('GET / enforces X-Content-Type-Options: nosniff', html.headers['x-content-type-options'] === 'nosniff');
    assertTest('GET / enforces X-Frame-Options: SAMEORIGIN', html.headers['x-frame-options'] === 'SAMEORIGIN');

    // 3. app.js
    const js = await testEndpoint('/app.js');
    assertTest('GET /app.js returns 200 OK & JavaScript content', js.statusCode === 200 && js.headers['content-type'].includes('application/javascript'));

    // 4. style.css
    const css = await testEndpoint('/style.css');
    assertTest('GET /style.css returns 200 OK & CSS content', css.statusCode === 200 && css.headers['content-type'].includes('text/css'));

    // 5. Evaluate GET
    const evalGet = await testEndpoint('/api/evaluate?x=7&y=2&n=3');
    assertTest('GET /api/evaluate?x=7&y=2&n=3 returns result 125', evalGet.statusCode === 200 && evalGet.body.includes('"result": 125'));

    // 6. Evaluate POST
    const evalPost = await testEndpoint('/api/evaluate', 'POST', JSON.stringify({ x: 10, y: 4, n: 4 }));
    assertTest('POST /api/evaluate returns result 1296', evalPost.statusCode === 200 && evalPost.body.includes('"result": 1296'));

    // 7. Quadrature
    const quad = await testEndpoint('/api/quadrature?x=1.0');
    const quadJson = JSON.parse(quad.body);
    assertTest('GET /api/quadrature returns Sophomore constant 0.783430510712134', quad.statusCode === 200 && Math.abs(quadJson.integral_value - 0.783430510712134) < 1e-12);

    // 8. Audit
    const audit = await testEndpoint('/api/audit');
    assertTest('GET /api/audit returns AUDIT_VERIFIED_100', audit.statusCode === 200 && audit.body.includes('AUDIT_VERIFIED_100'));

    // 9. Telemetry
    const telem = await testEndpoint('/api/telemetry');
    assertTest('GET /api/telemetry returns edge node telemetry', telem.statusCode === 200 && telem.body.includes('samuel-edge-node-01'));

    // 10. PDF Asset
    const pdf = await testEndpoint('/Rumus%20Perpangkatan%20Universal%204.0.pdf');
    assertTest('GET PDF Asset returns application/pdf & 200 OK', pdf.statusCode === 200 && pdf.headers['content-type'] === 'application/pdf');

    // 11. Avatar PNG Asset
    const avatar = await testEndpoint('/avatar_profile.png');
    assertTest('GET avatar_profile.png returns image/png & 200 OK', avatar.statusCode === 200 && avatar.headers['content-type'] === 'image/png');

    // 12. PWA Manifest
    const manifest = await testEndpoint('/manifest.json');
    assertTest('GET /manifest.json returns 200 OK & manifest content', manifest.statusCode === 200 && manifest.headers['content-type'].includes('json') && manifest.body.includes('standalone'));

    // 13. PWA Service Worker
    const sw = await testEndpoint('/sw.js');
    assertTest('GET /sw.js returns 200 OK & Service-Worker-Allowed header', sw.statusCode === 200 && sw.headers['content-type'].includes('javascript') && sw.headers['service-worker-allowed'] === '/');

    // 14. macOS Application Bundle ZIP Asset
    const macZip = await testEndpoint('/SamuelAI-macOS.zip');
    assertTest('GET /SamuelAI-macOS.zip returns application/zip & 200 OK', macZip.statusCode === 200 && macZip.headers['content-type'] === 'application/zip');

    console.log(`\n=========================================================================`);
    console.log(` 📊 LIVE HOST GOD-MODE VERIFICATION: ${passed}/${total} PASSED (${((passed/total)*100).toFixed(1)}%)`);
    console.log(`=========================================================================`);

  } catch (err) {
    hasError = true;
    console.error('Test execution error:', err);
  } finally {
    console.log('Sending shutdown signal to SamuelAI.exe...');
    child.stdin.write('q\n');
    setTimeout(() => {
      child.kill();
      process.exit(!hasError && passed === total ? 0 : 1);
    }, 800);
  }
}

run();
