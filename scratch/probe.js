const http = require('http');

function check(url, name) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`[${name}] Status: ${res.statusCode}, Body size: ${data.length} bytes`);
        if (data.includes('Java 21') || data.includes('Skill Galaxy') || data.includes('Vite') || data.includes('edx')) {
          console.log(`[${name}] Key markers found in HTML output.`);
        }
        resolve(data);
      });
    }).on('error', (err) => {
      console.error(`[${name}] Error: ${err.message}`);
      resolve(null);
    });
  });
}

async function run() {
  await check('http://localhost:5173/', 'edxhome (Atlas Hub)');
  await check('http://localhost:5177/', 'edxjava (Java Masterclass)');
}
run();
