// Writes a complete HTML file for every route, plus the sitemap and robots.txt.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const { render, renderHead, routes, SITE_URL } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const fonts = (await readdir(path.join(dist, 'assets')))
  .filter((file) => /^(bodoni-moda-latin-standard-(normal|italic)|hanken-grotesk-latin-wght-normal)-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');

const page = (url) =>
  template
    .replace('<!--head-->', () => `${renderHead(url)}\n    ${fonts}`)
    .replace('<!--app-->', () => render(url));

for (const route of routes) {
  const file = path.join(dist, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page(route));
}
await writeFile(path.join(dist, '404.html'), page('/404'));

const urls = routes.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
await rm(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages and 404.html (${fonts.split('\n').length} fonts preloaded)`);
