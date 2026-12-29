import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(new URL('..', import.meta.url).pathname);
const distDir = resolve(root, 'dist');
const template = readFileSync(resolve(distDir, 'index.html'), 'utf8');
const {
  render,
  getCanonicalUrl,
  getSeoForPath,
  getStructuredData,
  prerenderRoutes,
} = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const replaceTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) {
    throw new Error(`Could not update prerender template with ${pattern}`);
  }
  return html.replace(pattern, replacement);
};

const applySeo = (html, pathname) => {
  const page = getSeoForPath(pathname);
  const canonicalUrl = getCanonicalUrl(pathname);
  const robots = page.robots || 'index,follow';
  const structuredData = JSON.stringify(getStructuredData(pathname));

  let next = html;
  next = replaceTag(next, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${robots}" />`
  );
  next = replaceTag(
    next,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  next = replaceTag(
    next,
    /<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="structured-data" type="application/ld+json">${structuredData}</script>`
  );
  return next;
};

const writePage = (file, pathname) => {
  const { html, styleTags } = render(pathname);
  const page = applySeo(template, pathname)
    .replace('</head>', `${styleTags}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const outputPath = resolve(distDir, file);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, page);
};

for (const route of prerenderRoutes) {
  writePage(route.file, route.path);
}

writePage('404.html', '/404');

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${prerenderRoutes
  .map(
    (route) => `  <url>
    <loc>${getCanonicalUrl(route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(resolve(distDir, 'sitemap.xml'), sitemap);
writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap);
