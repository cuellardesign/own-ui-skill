#!/usr/bin/env node
/**
 * Portable blind A/B test runner for `own-ui-skill` (zero extra dependencies).
 *
 * Expected layout inside <tests-dir>/raw/:
 *   e1-with/index.html      e1-without/index.html
 *   e2-with/index.html      e2-without/index.html
 *   ... (auto-detects any e{N}-with / e{N}-without pairs)
 * Optional "before" page for any brief N:
 *   <tests-dir>/raw/e{N}-before/index.html  (or e{N}-with/original.html)
 *
 * Usage:
 *   node scripts/blind-test.mjs [tests-dir]
 *   node scripts/blind-test.mjs --help
 *
 * Requires: Node 20+, `playwright` (or `playwright-core` + local Chrome/Edge or CHROME_PATH).
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node scripts/blind-test.mjs [tests-dir]

Reads raw pairs from <tests-dir>/raw/e{N}-with/ and e{N}-without/ (each with index.html),
randomly assigns A and B, saves the key to <tests-dir>/solution.txt, captures desktop
(1440x900) and mobile (390x844) screenshots, reports overflow/broken images/errors, and
generates <tests-dir>/compare.html.

Environment:
  CHROME_PATH   Optional path to Chrome/Chromium/Edge executable (used with playwright-core).`);
  process.exit(0);
}

async function loadPlaywright() {
  const resolvers = [
    createRequire(path.join(process.cwd(), 'package.json')),
    createRequire(import.meta.url),
  ];
  for (const pkg of ['playwright', 'playwright-core']) {
    for (const req of resolvers) {
      try {
        return { mod: req(pkg), pkg };
      } catch { /* try next resolver */ }
    }
    try {
      return { mod: await import(pkg), pkg };
    } catch { /* try next package */ }
  }
  console.error('Playwright not found. Install it in your project: npm install -D playwright');
  process.exit(1);
}

function findBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function discoverBriefs(rawDir) {
  if (!fs.existsSync(rawDir)) {
    console.error(`Missing raw directory: ${rawDir}`);
    process.exit(1);
  }
  const entries = fs.readdirSync(rawDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  const ids = new Set();
  for (const d of entries) {
    const m = /^e(\d+)-(with|without)$/.exec(d.name);
    if (m) ids.add(Number(m[1]));
  }
  const sorted = [...ids].sort((a, b) => a - b);
  if (sorted.length === 0) {
    console.error(`No e{N}-with / e{N}-without pairs found in ${rawDir}`);
    process.exit(1);
  }
  return sorted.map((id) => {
    const withDir = `e${id}-with`;
    const withoutDir = `e${id}-without`;
    for (const dir of [withDir, withoutDir]) {
      const idx = path.join(rawDir, dir, 'index.html');
      if (!fs.existsSync(idx)) {
        console.error(`Missing required file: ${idx}`);
        process.exit(1);
      }
    }
    return { id, title: `Brief ${id}`, withDir, withoutDir };
  });
}

const baseDir = path.resolve(args.find((a) => !a.startsWith('-')) || './tests');
const rawDir = path.join(baseDir, 'raw');
const blindDir = path.join(baseDir, 'blind');
const shotsDir = path.join(baseDir, 'screenshots');

const briefs = discoverBriefs(rawDir);

fs.rmSync(blindDir, { recursive: true, force: true });
fs.rmSync(shotsDir, { recursive: true, force: true });
fs.mkdirSync(blindDir, { recursive: true });
fs.mkdirSync(shotsDir, { recursive: true });

const solutionLines = ['# Blind A/B Test Key (DO NOT open until all picks are recorded)', ''];
const targets = [];
const beforeSlugs = new Map();

for (const b of briefs) {
  const withIsA = crypto.randomInt(0, 2) === 0;
  const aSrc = withIsA ? b.withDir : b.withoutDir;
  const bSrc = withIsA ? b.withoutDir : b.withDir;
  solutionLines.push(`${b.title}: A = ${withIsA ? 'WITH skill' : 'WITHOUT skill'} | B = ${withIsA ? 'WITHOUT skill' : 'WITH skill'}`);

  for (const [letter, src] of [['A', aSrc], ['B', bSrc]]) {
    const dest = path.join(blindDir, `${b.id}-${letter}`);
    fs.cpSync(path.join(rawDir, src), dest, { recursive: true });
    const orig = path.join(dest, 'original.html');
    if (fs.existsSync(orig)) fs.unlinkSync(orig);
    targets.push({ id: b.id, letter, slug: `${b.id}-${letter}` });
  }

  // Optional "before" page (full directory copy so local ./img/ assets keep working)
  const beforeDirSrc = path.join(rawDir, `e${b.id}-before`);
  const beforeFileFallback = path.join(rawDir, b.withDir, 'original.html');
  if (fs.existsSync(path.join(beforeDirSrc, 'index.html'))) {
    const slug = `${b.id}-before`;
    fs.cpSync(beforeDirSrc, path.join(blindDir, slug), { recursive: true });
    beforeSlugs.set(b.id, slug);
  } else if (fs.existsSync(beforeFileFallback)) {
    const slug = `${b.id}-before`;
    const dest = path.join(blindDir, slug);
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(beforeFileFallback, path.join(dest, 'index.html'));
    const imgSrc = path.join(rawDir, b.withDir, 'img');
    if (fs.existsSync(imgSrc)) fs.cpSync(imgSrc, path.join(dest, 'img'), { recursive: true });
    beforeSlugs.set(b.id, slug);
  }
}

fs.writeFileSync(path.join(baseDir, 'solution.txt'), solutionLines.join('\n') + '\n', 'utf8');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const blindRoot = path.resolve(blindDir);

const server = http.createServer((req, res) => {
  let clean;
  try {
    clean = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  const rel = clean.replace(/^\/+/, '');
  let filePath = path.resolve(blindRoot, rel);
  if (filePath !== blindRoot && !filePath.startsWith(blindRoot + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

async function scrollAndSettle(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y <= h; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo({ top: h, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 250));
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(500);
}

const fullShots = new Map();
let browser;

try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;

  const { mod: pw, pkg } = await loadPlaywright();
  const launchOpts = { headless: true };
  if (process.env.CHROME_PATH || pkg === 'playwright-core') {
    const execPath = findBrowserExecutable();
    if (execPath) launchOpts.executablePath = execPath;
  }
  browser = await pw.chromium.launch(launchOpts);

  async function captureViewport(slug, label, vp, dsf, isMobile, captureFullWhenTall) {
    const url = `http://127.0.0.1:${port}/${slug}/index.html`;
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: dsf, hasTouch: isMobile, isMobile });
    const page = await ctx.newPage();
    let pageErrors = 0;
    let consoleErrors = 0;
    let httpErrors = 0;
    let navErrors = 0;
    page.on('pageerror', () => { pageErrors++; });
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors++; });
    page.on('response', (r) => { if (r.status() >= 400) httpErrors++; });

    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 20000 });
    } catch (err) {
      navErrors++;
      console.warn(`WARN [${slug}-${label}] navigation failed: ${err.message}`);
    }
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(shotsDir, `${slug}-${label}.png`), fullPage: false });

    const pre = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      tall: document.documentElement.scrollHeight > window.innerHeight * 1.15,
    }));

    let hasFull = false;
    if (captureFullWhenTall && pre.tall) {
      await scrollAndSettle(page);
      hasFull = true;
    }

    // Wait for lazy-loaded images after scrolling before checking naturalWidth
    const broken = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? null
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
                setTimeout(resolve, 3000);
              })
        )
      );
      return imgs.filter((i) => !i.complete || i.naturalWidth === 0).length;
    });

    if (hasFull) {
      await page.screenshot({ path: path.join(shotsDir, `${slug}-${label}-full.png`), fullPage: true });
    }

    await ctx.close();
    return { overflow: pre.overflow, broken, pageErrors, consoleErrors, httpErrors, navErrors, hasFull };
  }

  for (const [, slug] of beforeSlugs) {
    await captureViewport(slug, 'desktop', { width: 1440, height: 900 }, 1, false, false);
  }

  for (const t of targets) {
    const pc = await captureViewport(t.slug, 'desktop', { width: 1440, height: 900 }, 1, false, true);
    const mob = await captureViewport(t.slug, 'mobile', { width: 390, height: 844 }, 2, true, true);
    fullShots.set(t.slug, { desktop: pc.hasFull, mobile: mob.hasFull });
    const navTotal = pc.navErrors + mob.navErrors;
    const navPart = navTotal ? ` | navErrors=${navTotal}` : '';
    console.log(
      `${t.slug} | overflowPC=${pc.overflow} | overflowMob=${mob.overflow} | brokenImages=${pc.broken + mob.broken} | pageErrors=${pc.pageErrors + mob.pageErrors} | consoleErrors=${pc.consoleErrors + mob.consoleErrors} | httpErrors=${pc.httpErrors + mob.httpErrors}${navPart}`
    );
  }
} finally {
  if (browser) await browser.close();
  server.close();
}

const sections = briefs.map((b) => {
  const beforeSlug = beforeSlugs.get(b.id);
  return `
  <section class="brief">
    <h2>${b.title}</h2>
    ${beforeSlug ? `<details class="before"><summary>View overcrowded starting page (before)</summary><img src="./screenshots/${beforeSlug}-desktop.png" alt="Before" /><p><a href="./blind/${beforeSlug}/index.html" target="_blank">Open starting page live ↗</a></p></details>` : ''}
    <div class="pair">
      ${['A', 'B'].map((L) => {
        const slug = `${b.id}-${L}`;
        const f = fullShots.get(slug) || { desktop: false, mobile: false };
        return `
        <article class="col">
          <div class="col-head">
            <h3>Option ${L}</h3>
            <a class="live" href="./blind/${slug}/index.html" target="_blank">Open ${slug} live ↗</a>
          </div>
          <p class="label">Desktop (1440 px)</p>
          <img src="./screenshots/${slug}-desktop.png" alt="${b.title} ${L} desktop" />
          <p class="label">Mobile (390 px)</p>
          <img class="mob" src="./screenshots/${slug}-mobile.png" alt="${b.title} ${L} mobile" />
          ${f.desktop ? `<details><summary>Full page — desktop (${slug})</summary><img src="./screenshots/${slug}-desktop-full.png" alt="Desktop full" /></details>` : ''}
          ${f.mobile ? `<details><summary>Full page — mobile (${slug})</summary><img class="mob" src="./screenshots/${slug}-mobile-full.png" alt="Mobile full" /></details>` : ''}
        </article>`;
      }).join('')}
    </div>
  </section>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blind A / B Comparison — own-ui-skill</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #111214; color: #f4f4f5; padding: 32px; line-height: 1.5; }
    h1 { font-size: 26px; margin: 0 0 6px; }
    .sub { color: #a1a1aa; margin: 0 0 28px; }
    .brief { border-top: 1px solid #27272a; padding: 32px 0; }
    .brief h2 { margin: 0 0 18px; font-size: 20px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    @media (max-width: 960px) { .pair { grid-template-columns: 1fr; } }
    .col { background: #18181b; border: 1px solid #27272a; border-radius: 12px; padding: 18px; }
    .col-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .col-head h3 { margin: 0; font-size: 18px; }
    .live { color: #fff; text-decoration: none; border-bottom: 1px solid #71717a; font-size: 14px; }
    .label { font-size: 12px; color: #a1a1aa; margin: 14px 0 6px; }
    img { width: 100%; height: auto; border-radius: 8px; border: 1px solid #27272a; display: block; }
    img.mob { max-width: 300px; }
    details { margin-top: 12px; }
    details.before { margin-bottom: 18px; background: #18181b; padding: 12px 16px; border-radius: 8px; border: 1px solid #27272a; }
    summary { cursor: pointer; color: #d4d4d8; font-size: 14px; margin-bottom: 8px; }
  </style>
</head>
<body>
  <h1>Blind A / B Test</h1>
  <p class="sub">Pick A or B for each brief without knowing which one used your skill. Tip: if a live page uses ES modules, serve <code>blind/</code> over local HTTP.</p>
  ${sections}
</body>
</html>`;

fs.writeFileSync(path.join(baseDir, 'compare.html'), html, 'utf8');
console.log(`Done. Open ${path.join(baseDir, 'compare.html')} — answer key saved in solution.txt.`);
