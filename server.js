const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let reqPath = req.url === '/' ? '/preview.html' : req.url;
  
  if (reqPath.startsWith('/images/')) {
    const imgPath = path.join(__dirname, 'public', reqPath);
    fs.readFile(imgPath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Image Not Found');
      } else {
        const ext = path.extname(reqPath).toLowerCase();
        const contentType = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.png' ? 'image/png' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
    return;
  }

  if (reqPath === '/favicon.svg') {
    const favPath = path.join(__dirname, 'public', 'favicon.svg');
    fs.readFile(favPath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Favicon Not Found');
      } else {
        res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
        res.end(data);
      }
    });
    return;
  }

  const filePath = path.join(__dirname, reqPath.endsWith('.html') ? reqPath : 'preview.html');
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
