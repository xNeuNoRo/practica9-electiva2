import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const routes = new Map([
  ['/', {
    type: 'text/html; charset=utf-8',
    body: readFileSync(new URL('../public/index.html', import.meta.url)),
  }],
  ['/styles.css', {
    type: 'text/css; charset=utf-8',
    body: readFileSync(new URL('../public/styles.css', import.meta.url)),
  }],
  ['/health', {
    type: 'application/json; charset=utf-8',
    body: JSON.stringify({ status: 'ok' }),
  }],
]);

export function createApp() {
  return createServer((request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }

    const path = request.url.split('?')[0];
    const route = routes.get(path);

    if (!route) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Página no encontrada');
      return;
    }

    response.writeHead(200, { 'Content-Type': route.type });
    response.end(request.method === 'HEAD' ? undefined : route.body);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, '0.0.0.0', () => {
    console.log(`Servidor disponible en el puerto ${port}`);
  });
}
