const http = require('node:http');
const fs = require('node:fs');
const api = require('./api/jobs');

http.createServer((req, res) => {
  if (req.url.startsWith('/api/jobs')) return api(req, res);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(fs.readFileSync(`${__dirname}/public/index.html`));
}).listen(3000, () => console.log('http://localhost:3000'));
