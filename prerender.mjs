/* Build-time prerender: render the built app in headless Chromium and snapshot
   the resulting HTML back into dist/ (landing + /work), so crawlers get fully
   rendered content in the initial response. The client JS still hydrates.

   Runs after `vite build` (see package.json). Fails soft: if Chromium isn't
   available, it warns and leaves the SPA index.html untouched so the build
   still produces a working dist. */
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { execSync } from 'node:child_process';

const DIST = join(process.cwd(), 'dist');
const PORT = 4399;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain',
  '.json': 'application/json', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent((req.url || '/').split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';        // '/' -> '/index.html', '/work/' -> '/work/index.html'
    else if (!extname(p)) p += '/index.html';       // '/work' -> '/work/index.html'
    const data = await readFile(join(DIST, p));
    res.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});

await new Promise((r) => server.listen(PORT, r));

// Always seed /work with the SPA shell first, so /work exists (and the client
// renders the WorkShowcase from the path) even if the Chromium prerender below
// is unavailable and skipped.
try {
  const shell = await readFile(join(DIST, 'index.html'), 'utf8');
  for (const r of ['work', 'grande-prairie']) {
    await mkdir(join(DIST, r), { recursive: true });
    await writeFile(join(DIST, r, 'index.html'), shell, 'utf8');
  }
} catch (e) {
  console.warn('[prerender] could not seed route shells:', e.message);
}

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.warn('[prerender] playwright not installed — skipping prerender.');
  server.close();
  process.exit(process.env.CI || process.env.CF_PAGES ? 1 : 0);
}

// Cloudflare Pages CI installs the playwright package but not its browser binary,
// so launch() fails there and the prerender used to be skipped silently (crawlers
// got an empty #root). On CI, download the headless shell once and retry.
async function launchBrowser() {
  try {
    return await chromium.launch();
  } catch (err) {
    if (!process.env.CF_PAGES && !process.env.CI) throw err;
    console.log('[prerender] Chromium missing on CI — installing headless shell…');
    execSync('npx playwright install --only-shell chromium', { stdio: 'inherit' });
    return await chromium.launch();
  }
}

// Render one route and return a clean HTML snapshot once the app marks it rendered
// (src/main.jsx sets <html data-rendered="landing|work"> after mount) — a stable
// signal that doesn't break when page copy changes.
async function snapshot(page, path, marker) {
  await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await page.waitForFunction((m) => {
    const root = document.getElementById('root');
    return root && root.children.length > 0 && document.documentElement.dataset.rendered === m;
  }, marker, { timeout: 20000 });
  await page.waitForTimeout(1000);
  // Strip cal.com embed artifacts so embed.js isn't baked into the snapshot
  // (double-load otherwise breaks the calendar). Harmless where there's no embed.
  await page.evaluate(() => {
    document.querySelectorAll('script[src*="cal.com/embed"], script[src*="app.cal.com"]').forEach((el) => el.remove());
    const cal = document.getElementById('hx-cal');
    if (cal) cal.innerHTML = '';
  });
  const html = await page.content();
  if (!html.includes(`data-rendered="${marker}"`)) throw new Error(`rendered content missing (${marker})`);
  return '<!doctype html>\n' + html.replace(/^<!doctype html>/i, '');
}

let browser;
try {
  browser = await launchBrowser();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();

  const landing = await snapshot(page, '/', 'landing');
  await writeFile(join(DIST, 'index.html'), landing, 'utf8');

  const work = await snapshot(page, '/work', 'work');
  await writeFile(join(DIST, 'work', 'index.html'), work, 'utf8');

  const local = await snapshot(page, '/grande-prairie', 'local');
  await writeFile(join(DIST, 'grande-prairie', 'index.html'), local, 'utf8');

  console.log('[prerender] snapshots written (landing + /work + /grande-prairie).');
} catch (err) {
  console.warn('[prerender] SKIPPED — landing and /work ship as an empty SPA shell:', err.message);
  // On CI an empty shell is a regression for crawlers: fail so the last good deploy stays live.
  if (process.env.CI || process.env.CF_PAGES) process.exitCode = 1;
} finally {
  // Always close Chromium, or a failed snapshot leaves it running and the build never exits.
  await browser?.close().catch(() => {});
  server.close();
}
