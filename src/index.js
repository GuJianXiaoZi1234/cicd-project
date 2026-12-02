import http from 'node:http';
export function add(a, b) {
  return a + b;
}

const port = process.env.PORT || 3000;

if (process.argv[1] && process.argv[1].endsWith('index.js')) {
  http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`hello from CI/CD, 1 + 2 = ${add(1, 2)}\n`);
  }).listen(port, '0.0.0.0', () => {
    console.log(`listening on 0.0.0.0:${port}`);
  });
}