#!/usr/bin/env node
/* Rebuilds sitemap.xml at the repo root from the site's own pages.
 *   node tools/sitemap/build.js
 * A page is listed when it has <link rel="canonical"> and no robots noindex; the
 * canonical URL is used as-is, so the sitemap always matches what each page declares.
 * lastmod is the date of the page's last commit (file date if it isn't committed yet).
 * Run it after adding or removing pages, and commit sitemap.xml with them. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const SKIP_DIRS = new Set(['.git', 'tools', 'assets', 'node_modules']);

function htmlFiles(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(htmlFiles(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function lastmod(file) {
  try {
    const d = execFileSync('git', ['-C', ROOT, 'log', '-1', '--format=%cs', '--', path.relative(ROOT, file)],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (d) return d;
  } catch (e) { /* git not available: fall back to the file date */ }
  return fs.statSync(file).mtime.toISOString().slice(0, 10);
}

const pages = [];
for (const f of htmlFiles(ROOT)) {
  const html = fs.readFileSync(f, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html)) continue;
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  if (!m || !/^https:\/\/icutraining\.org\//.test(m[1])) continue;
  pages.push({ loc: m[1], lastmod: lastmod(f) });
}

// Home first, then section index pages, then everything else alphabetically.
const rank = u => (u === 'https://icutraining.org/' ? 0 : /\/(index\.html)?$/.test(u) ? 1 : 2);
pages.sort((a, b) => rank(a.loc) - rank(b.loc) || a.loc.localeCompare(b.loc));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(p => `  <url><loc>${esc(p.loc)}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
console.log('sitemap.xml: ' + pages.length + ' pages');
