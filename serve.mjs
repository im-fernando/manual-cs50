// Servidor estático mínimo para pré-visualizar o site gerado (npm run dev).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));
const outDir = path.join(root, config.outDir);
const port = Number(process.env.PORT) || 8000;

const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8'
};

const exists = async (p) => {
    try {
        return (await stat(p)).isFile();
    } catch {
        return false;
    }
};

createServer(async (req, res) => {
    let requested = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);

    // Em produção o site pode ficar em um subcaminho (GitHub Pages, por exemplo);
    // aqui esse prefixo é removido para a pré-visualização funcionar igual.
    const base = (config.basePath || '').replace(/\/$/, '');
    if (base && requested.startsWith(base)) {
        requested = requested.slice(base.length) || '/';
    }

    let file = path.join(outDir, requested);

    // URLs sem extensão (/pt/3/printf) servem o index.html da pasta.
    if (!(await exists(file))) {
        for (const candidate of [path.join(file, 'index.html'), `${file}.html`]) {
            if (await exists(candidate)) {
                file = candidate;
                break;
            }
        }
    }

    if (!file.startsWith(outDir) || !(await exists(file))) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end('404');
        return;
    }

    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
}).listen(port, () => {
    console.log(`\n  http://localhost:${port}/${config.defaultLocale}/\n`);
});
