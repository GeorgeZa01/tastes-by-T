// Writes one static HTML file per page so Google sees full content, titles and schema without running JS.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const dist = resolve('dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const { render, PAGES } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const page = (path) => {
  const { html, head } = render(path);
  return template.replace('<!--head-->', head).replace('<!--app-->', html);
};

for (const { path } of PAGES) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  writeFileSync(resolve(dist, file), page(path));
}
writeFileSync(resolve(dist, '404.html'), page('/404'));

const today = new Date().toISOString().slice(0, 10);
const site = 'https://www.tastesbyt.co.za';
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(
    (p) => `  <url><loc>${site}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod></url>`,
  ).join('\n')}\n</urlset>\n`,
);

// Self-check: every page has its own title, one h1, a canonical and schema.
for (const { path } of PAGES) {
  const html = readFileSync(resolve(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`), 'utf8');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1 || !html.includes('rel="canonical"') || !html.includes('application/ld+json') || html.includes('<!--app-->'))
    throw new Error(`Prerender check failed for ${path} (h1 count ${h1s})`);
}
rmSync(resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${PAGES.length} pages + 404 and sitemap.xml`);
