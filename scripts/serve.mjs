import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve(process.argv[2] || '.');
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2'};
http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname.split('/').some(s => s.startsWith('.') && s !== '')) throw new Error('Not found');
    if (pathname === '/preview.html' && root !== resolve('dist')) {
      const html = (await readFile(resolve(root,'index.html'),'utf8')).replace('src="js/app.js"','src="preview/app.js"').replace('</head>','<link rel="stylesheet" href="preview/styles.css"></head>');
      res.writeHead(200, {'Content-Type':types['.html']});res.end(html);return;
    }
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) throw new Error('Not found');
    res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'});
    res.end(await readFile(file));
  } catch {res.writeHead(404);res.end('Não encontrado');}
}).listen(port, '0.0.0.0', () => console.log(`Cozinha Leve: porta ${port}, diretório ${root}`));
