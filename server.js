const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  // Handle log endpoint
  if (req.method === 'POST' && req.url === '/api/log-message') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        
        // Handle Step 1 message
        if (data.type === 'initial_message') {
          console.log('\n========================================');
          console.log(`📩 STEP 1 MESSAGE: "${data.message}"`);
          console.log('========================================\n');
        } 
        // Handle failed attempts on Step 2
        else if (data.type === 'sorry_attempt') {
          console.log(`❌ SORRY ATTEMPT #${data.attemptNumber}: She typed "${data.typed}"`);
        } 
        // Handle successful 'sorry' entry
        else if (data.type === 'sorry_success') {
          console.log('\n========================================');
          console.log(`🎉 APOLOGY ACCEPTED! Took her ${data.attempts} attempt(s) to type 'sorry'.`);
          console.log('========================================\n');
        }
        // Fallback for standard message
        else if (data.message) {
          console.log('\n========================================');
          console.log(`📩 HER MESSAGE: "${data.message}"`);
          console.log('========================================\n');
        }
      } catch (e) {
        console.log('Error parsing log:', body);
      }
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok' }));
    });
    return;
  }

  // Serve static HTML file
  fs.readFile(path.join(__dirname, 'index.html'), (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Server Error');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});