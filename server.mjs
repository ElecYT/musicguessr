import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const catalogPath = join(root, 'catalog.js');

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg'
};

createServer(async (request, response) => {
  try {
    if (request.url === '/api/seeds' && request.method === 'GET') {
      sendJson(response, { seeds: await readSeedsFromCatalog() });
      return;
    }

    if (request.url === '/api/seeds' && request.method === 'POST') {
      const payload = JSON.parse(await readBody(request));
      const seeds = validateSeeds(payload.seeds);
      await writeSeedsToCatalog(seeds);
      sendJson(response, { seeds });
      return;
    }

    await serveStatic(request, response);
  } catch (error) {
    response.writeHead(error.statusCode ?? 500, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: error.message }));
  }
}).listen(port, () => {
  console.log(`MusicGuessr dev server running at http://localhost:${port}`);
});

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://localhost:${port}`);
  const requestedPath = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  const safePath = normalize(requestedPath).replace(/^\.\.(\/|\\|$)/, '');
  const filePath = join(root, safePath);

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  try {
    const file = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': contentTypes[extname(filePath)] ?? 'application/octet-stream' });
    response.end(file);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', chunk => {
      body += chunk;
      if (body.length > 200_000) {
        reject(Object.assign(new Error('Request body too large'), { statusCode: 413 }));
        request.destroy();
      }
    });
    request.on('end', () => resolve(body));
    request.on('error', reject);
  });
}

function validateSeeds(seeds) {
  if (!Array.isArray(seeds) || seeds.length === 0) {
    throw Object.assign(new Error('Expected a non-empty seeds array'), { statusCode: 400 });
  }

  return seeds.map(seed => {
    const genre = clean(seed.genre);
    const subgenre = clean(seed.subgenre);
    const style = clean(seed.style);
    const terms = Array.isArray(seed.terms) ? seed.terms.map(clean).filter(Boolean) : [];

    if (!genre || !subgenre || !style || terms.length === 0) {
      throw Object.assign(new Error('Each seed needs genre, subgenre, style, and terms'), { statusCode: 400 });
    }

    return { genre, subgenre, style, terms };
  }).sort((a, b) => a.genre.localeCompare(b.genre) || a.subgenre.localeCompare(b.subgenre) || a.style.localeCompare(b.style));
}

function clean(value) {
  return String(value ?? '').trim();
}

async function readSeedsFromCatalog() {
  const source = await readFile(catalogPath, 'utf8');
  const match = source.match(/export const GENRE_SEEDS = (\[[\s\S]*?\n\]);/);
  if (!match) {
    throw Object.assign(new Error('Could not find GENRE_SEEDS in catalog.js'), { statusCode: 500 });
  }

  return validateSeeds(Function(`return (${match[1]});`)());
}

async function writeSeedsToCatalog(seeds) {
  const source = await readFile(catalogPath, 'utf8');
  const replacement = `export const GENRE_SEEDS = ${JSON.stringify(seeds, null, 2)};`;
  const nextSource = source.replace(/export const GENRE_SEEDS = \[[\s\S]*?\n\];/, replacement);

  if (nextSource === source) {
    throw Object.assign(new Error('Could not find GENRE_SEEDS in catalog.js'), { statusCode: 500 });
  }

  await writeFile(catalogPath, `${nextSource.trim()}\n`);
}

function sendJson(response, payload) {
  response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}
