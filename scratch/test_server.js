const { spawn } = require('child_process');
const http = require('http');
const path = require('path');

async function testProject(prefix, port, expectedMarker) {
  return new Promise((resolve) => {
    console.log(`Starting ${prefix} on port ${port}...`);
    const projectDir = path.resolve(__dirname, '..', prefix);
    const viteBin = path.join(projectDir, 'node_modules', 'vite', 'bin', 'vite.js');
    
    const proc = spawn(process.execPath, [viteBin, 'preview', '--port', port.toString()], {
      cwd: projectDir,
      stdio: 'pipe'
    });

    proc.stdout.on('data', d => console.log(`[${prefix} stdout]:`, d.toString().trim()));
    proc.stderr.on('data', d => console.error(`[${prefix} stderr]:`, d.toString().trim()));

    setTimeout(() => {
      http.get(`http://127.0.0.1:${port}/`, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          console.log(`[${prefix}] HTTP ${res.statusCode}, Body size: ${body.length} bytes`);
          const hasMarker = body.includes(expectedMarker);
          console.log(`[${prefix}] Verified marker '${expectedMarker}': ${hasMarker ? 'PASS' : 'FAIL'}`);
          proc.kill();
          resolve(hasMarker);
        });
      }).on('error', (err) => {
        console.error(`[${prefix}] Failed to connect:`, err.message);
        proc.kill();
        resolve(false);
      });
    }, 2500);
  });
}

async function main() {
  const dotnetOk = await testProject('edxdotnet', 5179, '.NET 10');
  const homeOk = await testProject('edxhome', 5173, 'edxpro');
  console.log(`Final Verification: Dotnet [${dotnetOk ? 'PASS' : 'FAIL'}], Home [${homeOk ? 'PASS' : 'FAIL'}]`);
  process.exit(dotnetOk && homeOk ? 0 : 1);
}

main();
