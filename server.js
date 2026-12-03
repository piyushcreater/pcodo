// =========================================================
// Local static server — bina kisi dependency ke, sirf testing ke liye.
// Live site GitHub Pages / Netlify / Vercel par chalegi.
//
//   node server.js               -> http://127.0.0.1:3000
//   PORT=8080 node server.js     -> port badalne ke liye
//   HOST=0.0.0.0 node server.js  -> same network ke doosre devices par bhi dikhana ho toh
// =========================================================
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.mkv': 'video/x-matroska',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.flac': 'audio/flac',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

const NOT_FOUND = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Not found</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; text-align: center;
         background: #f6f5f1; color: #16181d; font: 16px/1.6 system-ui, sans-serif; }
  a { color: #0f766e; }
</style>
<div>
  <h1>404</h1>
  <p>File not found. <a href="/">Go to the download page</a></p>
</div>
</html>
`;

const server = http.createServer((req, res) => {
  const headOnly = req.method === 'HEAD';
  const send = (status, body, headers = {}) => {
    res.writeHead(status, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      ...headers
    });
    res.end(headOnly ? undefined : body);
  };
  const notFound = () => send(404, NOT_FOUND, { 'Content-Type': 'text/html; charset=utf-8' });

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(405, 'Method not allowed', { Allow: 'GET, HEAD' });
  }

  // URL ko path mein badalte hain; galat encoding par 400.
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (e) {
    return send(400, 'Bad request');
  }
  if (pathname.endsWith('/')) pathname += 'index.html';

  // Folder ke bahar ki koi bhi file serve nahi hogi.
  const filePath = path.normalize(path.join(ROOT, pathname));
  const relative = path.relative(ROOT, filePath);
  const blocked = relative.startsWith('..') ||
    path.isAbsolute(relative) ||
    relative.split(path.sep).some(segment => segment.startsWith('.') || segment === 'node_modules');
  if (blocked) return notFound();

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) return notFound();

    const headers = {
      'Content-Type': TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
      'Last-Modified': stat.mtime.toUTCString(),
      'X-Content-Type-Options': 'nosniff'
    };

    // Video/audio ko aage-peeche (seek) karne ke liye Range support.
    let start = 0;
    let end = stat.size - 1;
    let status = 200;
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (match && (match[1] !== '' || match[2] !== '')) {
      if (match[1] === '') {
        start = Math.max(0, stat.size - Number(match[2]));
      } else {
        start = Number(match[1]);
        if (match[2] !== '') end = Math.min(Number(match[2]), stat.size - 1);
      }
      if (start > end || start >= stat.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        return res.end();
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
    }

    headers['Content-Length'] = Math.max(0, end - start + 1);
    res.writeHead(status, headers);
    if (headOnly || stat.size === 0) return res.end();

    const stream = fs.createReadStream(filePath, { start, end });
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
});

server.on('request', (req, res) => {
  res.on('finish', () => console.log(`${req.method} ${res.statusCode} ${req.url}`));
});

server.on('clientError', (err, socket) => {
  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} pehle se busy hai. Doosra port try karein: PORT=8080 node server.js`);
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  const shown = HOST === '0.0.0.0' ? 'localhost' : HOST;
  console.log(`Server chal raha hai: http://${shown}:${PORT}`);
  console.log('Band karne ke liye Ctrl + C dabayein.');
});
