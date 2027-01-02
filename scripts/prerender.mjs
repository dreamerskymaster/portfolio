/**
 * Post-build prerender.
 *
 * The app is a client-rendered SPA, so every route ships the same index.html
 * with an empty #root. Crawlers that do not execute JavaScript — which
 * includes GPTBot, ClaudeBot and PerplexityBot — therefore see no title, no
 * description and no content on any page but the homepage.
 *
 * This writes a real HTML file per route with that route's title,
 * description, canonical, Open Graph tags and JSON-LD, plus the page's key
 * content inside <noscript> so a non-JS crawler has something to read.
 * Vercel serves /about from dist/about/index.html. There is no catch-all
 * rewrite: every route the app has is written here, and any other path gets
 * dist/404.html with a real 404 status (written at the end of this script).
 * A new route in App.tsx therefore needs an entry in `routes` below.
 *
 * This is not full DOM prerendering: pages are React.lazy, so rendering them
 * server-side would emit the Suspense fallback rather than the page. Doing it
 * properly means reworking the lazy boundaries.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = (process.env.VITE_SITE_URL || 'https://manufx.vercel.app').replace(/\/$/, '');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Pull real content out of the data layer rather than duplicating copy here.
const profileSrc = readFileSync(join(root, 'src/data/profile.ts'), 'utf8');
const jsonSlice = (key) => {
  const i = profileSrc.indexOf(`"${key}": [`);
  if (i === -1) return [];
  let d = 0, start = profileSrc.indexOf('[', i), j = start;
  for (; j < profileSrc.length; j++) {
    if (profileSrc[j] === '[') d++;
    else if (profileSrc[j] === ']' && --d === 0) break;
  }
  try { return JSON.parse(profileSrc.slice(start, j + 1)); } catch { return []; }
};
const projects = jsonSlice('projects');
const experience = jsonSlice('experience');

const NAME = 'Ajith Srikanth';
const routes = [
  { path: '/', title: `${NAME} | Industrial Engineer Building AI Tools for Operations`, desc: 'Industrial engineer who builds AI tools for operations. Inventory Forecast Analyst at Van Dyk Recycling Solutions; previously manufacturing engineering at Hero MotoCorp; M.S. in Advanced and Intelligent Manufacturing, Northeastern University.' },
  { path: '/about', title: `About ${NAME}`, desc: 'Explore the technical evolution of Ajith Srikanth, from Mechatronics foundations to leading about 30 direct reports at Hero MotoCorp and building AI tools for manufacturing operations.' },
  { path: '/projects', title: `Projects | ${NAME}`, desc: `${projects.length} engineering and applied-AI projects spanning inventory analytics, AI agents and automation, computer vision, PLC control and manufacturing systems.` },
  { path: '/writings', title: `Writings | ${NAME}`, desc: 'Articles, research papers and newsletter issues by Ajith Srikanth on manufacturing, automation and AI.' },
  { path: '/certifications', title: `Certifications | ${NAME}`, desc: 'Certifications and courses by Ajith Srikanth in Six Sigma, project management, smart manufacturing, operations and supply chain.' },
  { path: '/career-artifacts', title: `Career Artifacts | ${NAME}`, desc: 'Career Artifacts: an internship report and two industry visit reports written by Ajith Srikanth as an engineering undergraduate.' },
  { path: '/hobbies', title: `Hobbies | ${NAME}`, desc: "Ajith Srikanth's interests outside work: travel, cooking, food, cycling, hiking, music, cinema and working on his car." },
  { path: '/contact', title: `Contact ${NAME}`, desc: 'Contact Ajith Srikanth about manufacturing, operations analytics and applied-AI roles.' },
  { path: '/resume', title: `Resume | ${NAME}`, desc: 'Resume of Ajith Srikanth, industrial engineer who builds AI tools for operations. View it here or download the PDF.' },
];

for (const p of projects) {
  routes.push({
    path: `/projects/${p.id}`,
    title: `${p.title} | ${NAME}`,
    desc: p.summary || '',
    project: p,
  });
}

const bodyFor = (r) => {
  const out = [`<h1>${esc(r.title)}</h1>`, `<p>${esc(r.desc)}</p>`];
  if (r.project) {
    const p = r.project;
    if (p.technologies?.length) out.push(`<p>Technologies: ${esc(p.technologies.join(', '))}</p>`);
    if (p.impact?.length) out.push('<ul>' + p.impact.map((i) => `<li>${esc(i)}</li>`).join('') + '</ul>');
    if (p.businessContext) out.push(`<p>${esc(p.businessContext)}</p>`);
    if (p.challenge) out.push(`<p>${esc(p.challenge)}</p>`);
  }
  if (r.path === '/projects') {
    out.push('<ul>' + projects.map((p) => `<li><a href="/projects/${esc(p.id)}">${esc(p.title)}</a> — ${esc(p.summary || '')}</li>`).join('') + '</ul>');
  }
  if (r.path === '/about' || r.path === '/') {
    out.push('<ul>' + experience.map((e) => `<li>${esc(e.role)} — ${esc(e.company)} (${esc(e.start)} – ${esc(e.end)})</li>`).join('') + '</ul>');
  }
  return out.join('\n');
};

const template = readFileSync(join(dist, 'index.html'), 'utf8');
let written = 0;

// Tags that a page also sets through react-helmet-async carry data-rh="true".
// Helmet treats tags with that attribute as its own, so on hydration it
// replaces them instead of adding a second description or canonical.
const setHead = (html, { title, desc, url, robots }) => {
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(desc)}" data-rh="true" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" data-rh="true" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(desc)}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${esc(url)}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(desc)}" />`);
  html = html.replace(/<meta name="twitter:url" content="[^"]*"\s*\/?>/, `<meta name="twitter:url" content="${esc(url)}" />`);
  if (robots) html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${esc(robots)}" />`);
  return html;
};

// JSON inside <script> must not be able to close the tag.
const jsonLd = (obj) => `<script type="application/ld+json" data-rh="true">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

for (const r of routes) {
  const canonical = `${SITE}${r.path}`;
  let html = setHead(template, { title: r.title, desc: r.desc, url: canonical });

  const extra = [`<link rel="canonical" href="${esc(canonical)}" data-rh="true" />`];
  if (r.project) {
    // Same object src/components/StructuredData.tsx renders on the client.
    const p = r.project;
    extra.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      headline: p.title,
      description: p.summary,
      url: canonical,
      dateCreated: p.date,
      keywords: p.technologies?.join(', '),
      author: { '@type': 'Person', name: NAME, url: SITE },
      ...(p.images?.length ? { image: `${SITE}${p.images[0]}` } : {}),
    }));
  }
  if (r.path === '/') {
    extra.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ManuFX Portfolio',
      url: SITE,
      author: { '@type': 'Person', name: NAME },
    }));
  }
  html = html.replace('</head>', `  ${extra.join('\n    ')}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript>\n${bodyFor(r)}\n    </noscript>`);

  const outDir = r.path === '/' ? dist : join(dist, r.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
  written++;
}

// 404 page. Vercel serves dist/404.html with status 404 for any path that is
// not a file, so unknown URLs are real 404s instead of the homepage with a 200.
// It still boots the app, which renders the in-app "Page not found" screen.
{
  let html = setHead(template, {
    title: `Page not found | ${NAME}`,
    desc: `This page does not exist. Browse ${NAME}'s projects, writing and resume instead.`,
    url: `${SITE}/`,
    robots: 'noindex',
  });
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <noscript>\n<h1>Page not found</h1>\n<p>This page does not exist. <a href="/">Go to the homepage</a> or <a href="/projects">see all projects</a>.</p>\n    </noscript>`
  );
  writeFileSync(join(dist, '404.html'), html);
}

// Regenerate sitemap.xml from the same route list so it can never drift
// from what actually ships.
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((r) => {
    const loc = `${SITE}${r.path}`;
    const priority = r.path === '/' ? '1.0' : r.project ? '0.7' : '0.8';
    return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
try {
  writeFileSync(join(root, 'public/sitemap.xml'), sitemap);
} catch {
  // Ignored if public/ is read-only in build environment
}

console.log(`prerendered ${written} routes, sitemap has ${routes.length} urls`);
