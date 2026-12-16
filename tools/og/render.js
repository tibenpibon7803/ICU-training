#!/usr/bin/env node
/* Render share-card (Open Graph) images: 1200x630 PNG, deviceScaleFactor 1, into assets/og/<name>.png.
 * Usage (from the repo root):  node tools/og/render.js            -> all cards in tools/og/cards.json
 *                              node tools/og/render.js acs hf     -> only these names
 * Then each PNG is palette-quantized by optimize.py (python3 + Pillow) to stay < 300 KB.
 * Needs Playwright (npm i -g playwright && npx playwright install chromium). Not part of the site build. */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { spawnSync } = require('child_process');

const here = __dirname;
const out = path.join(here, '..', '..', 'assets', 'og');
const { cards } = JSON.parse(fs.readFileSync(path.join(here, 'cards.json'), 'utf8'));
const only = process.argv.slice(2);
const tpl = fs.readFileSync(path.join(here, 'template.html'), 'utf8');

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of cards) {
    if (only.length && !only.includes(c.name)) continue;
    const html = tpl.replace('<script>', '<script>window.CARD = ' + JSON.stringify(c).replace(/</g, '\\u003c') + ';</script>\n<script>');
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(out, c.name + '.png');
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    // quantize to a 256-colour palette so each card stays well under 300 KB (gradients compress badly as truecolour PNG)
    const r = spawnSync('python3', [path.join(here, 'optimize.py'), file], { stdio: 'inherit' });
    if (r.status !== 0) console.warn('optimize.py failed (needs python3 + Pillow); ' + file + ' is ' + Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
