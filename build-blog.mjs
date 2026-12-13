/* Blog static-site generator.
   Reads posts (local markdown now; Notion later) and writes fully static,
   SEO-optimized HTML pages into dist/blog/ + regenerates dist/sitemap.xml.

   Runs after `vite build` (see package.json). Blog pages are pure static HTML
   (no client JS needed) so they index fast and load instantly. */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

// Load .env (no dependency) so NOTION_TOKEN / NOTION_DB reach notion.mjs.
if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const SITE = 'https://hongix.com';
const POSTS_DIR = join(ROOT, 'src/blog/posts');

// ---- content source ---------------------------------------------------------
// Swap-in point for Notion: when NOTION_TOKEN + NOTION_DB are set we'll fetch
// published rows here instead of reading local markdown. Same shape either way.
async function getPosts() {
  const local = await readLocalPosts();
  if (process.env.NOTION_TOKEN && process.env.NOTION_DB) {
    try {
      const { fetchNotionPosts } = await import('./notion.mjs');
      const notion = await fetchNotionPosts();
      console.log(`[blog] Notion connected: ${notion.length} published post(s)`);
      const dup = notion.find((n, i) => notion.findIndex((m) => m.slug === n.slug) !== i);
      if (dup) { console.error(`[blog] two published Notion posts share the slug "${dup.slug}" — aborting build.`); process.exit(1); }
      const bySlug = new Map(local.map((p) => [p.slug, p]));
      for (const n of notion) bySlug.set(n.slug, n); // Notion wins over a local file with the same slug
      return [...bySlug.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
    } catch (e) {
      // On CI the blog lives only in Notion: publishing local-only would ship an
      // empty blog and 404 every post. Fail the build so the last good deploy stays.
      if (process.env.CI || process.env.CF_PAGES) {
        console.error('[blog] Notion fetch failed on CI — aborting build:', e.message);
        process.exit(1);
      }
      console.warn('[blog] Notion fetch failed, using local markdown only:', e.message);
    }
  }
  return local;
}

async function readLocalPosts() {
  let files = [];
  try { files = (await readdir(POSTS_DIR)).filter((f) => f.endsWith('.md')); }
  catch { return []; } // dir may not exist once all posts are moved to Notion
  const posts = [];
  for (const f of files) {
    const raw = await readFile(join(POSTS_DIR, f), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    if (String(data.status || 'published').toLowerCase() === 'draft') continue;
    posts.push({
      title: data.title || 'Untitled',
      slug: data.slug || f.replace(/\.md$/, ''),
      date: data.date || '',
      excerpt: data.excerpt || '',
      tags: data.tags || [],
      author: data.author || 'Gitta Ayu Putri',
      html: marked.parse(body),
      text: body,
    });
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Minimal frontmatter parser (avoids an extra dependency).
function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    const unquote = (s) => ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'")) ? s.slice(1, -1) : s);
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
    } else {
      val = unquote(val);
    }
    data[key] = val;
  }
  return { data, body: m[2] };
}

// ---- helpers ----------------------------------------------------------------
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const readTime = (t) => Math.max(1, Math.round(t.trim().split(/\s+/).length / 200));
const fmtDate = (d) => {
  if (!d) return '';
  try { return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); }
  catch { return d; }
};

async function tokensCss() {
  const files = ['tokens/fonts.css', 'tokens/colors.css', 'tokens/typography.css', 'tokens/spacing.css', 'tokens/base.css'];
  const parts = await Promise.all(files.map((f) => readFile(join(ROOT, f), 'utf8')));
  // strip the relative @imports inside styles.css chain (we inline directly)
  return parts.join('\n').replace(/@import url\(['"]\.\/[^)]+\);/g, '');
}

const BLOG_CSS = `
  body { background-color:#FDFBF4; background-image:radial-gradient(rgba(70,52,18,.055) 1px, transparent 1.1px); background-size:15px 15px; background-position:-5px -5px; }
  .bx-wrap { max-width:720px; margin:0 auto; padding:0 24px; }
  /* Header mirrors the site's floating pill header (src/sections/Sections1.jsx Header). */
  .bx-head { position:sticky; top:0; z-index:10; padding:18px 24px; }
  .bx-bar { max-width:1100px; margin:0 auto; display:flex; align-items:center; gap:18px; padding:10px 14px 10px 18px; background:rgba(255,251,241,.82); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); border:var(--bw) solid var(--line); border-radius:var(--radius-pill); box-shadow:var(--shadow-md); }
  .bx-brand { display:inline-flex; align-items:center; margin-left:10px; }
  .bx-brand img { height:34px; width:auto; display:block; }
  .bx-nav { display:flex; gap:4px; margin-left:8px; }
  .bx-nav a { color:var(--ink); text-decoration:none; font-weight:600; font-size:15px; padding:8px 14px; border-radius:var(--radius-pill); }
  .bx-nav a:hover, .bx-nav a[aria-current] { background:var(--cream-deep, rgba(70,52,18,.06)); }
  .bx-actions { margin-left:auto; display:flex; align-items:center; gap:10px; }
  .bx-btn-sm { display:inline-flex; align-items:center; gap:7px; font-family:var(--font-display); font-weight:700; font-size:15px; color:var(--ink); text-decoration:none; padding:9px 16px; border-radius:var(--radius-pill); border:var(--bw) solid var(--line); }
  .bx-btn-sm.ghost { background:var(--paper); }
  .bx-btn-sm.primary { background:var(--yellow-400); box-shadow:var(--shadow-sm); }
  @media (max-width:900px){ .bx-nav{display:none;} }
  main { padding:56px 0 88px; }
  .bx-eyebrow { font-family:var(--font-mono); font-weight:700; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--coral-500); }
  article h1 { font-size:var(--text-4xl); line-height:1.1; letter-spacing:-.03em; margin:14px 0 0; }
  .bx-meta { display:flex; gap:10px; align-items:center; flex-wrap:wrap; color:var(--ink-faint); font-family:var(--font-mono); font-size:13px; margin:20px 0 0; }
  .bx-tag { background:var(--paper); border:1px solid var(--line); border-radius:999px; padding:3px 11px; font-size:12px; color:var(--ink-soft); }
  article .bx-body { margin-top:36px; font-size:18px; line-height:1.7; color:var(--ink); }
  .bx-body h2 { font-size:var(--text-xl); margin:40px 0 12px; letter-spacing:-.02em; }
  .bx-body h3 { font-size:var(--text-lg); margin:30px 0 10px; letter-spacing:-.01em; }
  .bx-body .bx-hl { background:linear-gradient(180deg, transparent 58%, rgba(255,192,46,.55) 0); font-weight:600; padding:0 1px; }
  .bx-body .bx-table-wrap { overflow-x:auto; margin:26px 0; }
  .bx-body table.bx-table { width:100%; border-collapse:collapse; font-size:16px; line-height:1.55; }
  .bx-body .bx-table th, .bx-body .bx-table td { border:1px solid var(--line); padding:14px 16px; text-align:left; vertical-align:top; }
  .bx-body .bx-table th { background:var(--paper); font-weight:700; letter-spacing:-.01em; }
  .bx-body p { margin:0 0 20px; }
  .bx-body img { display:block; width:100%; height:auto; border-radius:var(--radius-lg); border:1px solid var(--line); box-shadow:var(--shadow-sm); background:var(--paper); margin:8px 0; }
  .bx-body blockquote { margin:24px 0; padding:4px 0 4px 20px; border-left:3px solid var(--yellow-400); font-family:var(--font-display); font-size:1.15em; line-height:1.5; color:var(--ink); }
  .bx-body blockquote p { margin:0; }
  .bx-body > img { margin:8px 0 28px; } /* Notion images aren't wrapped in <p>; match markdown spacing */
  .bx-body ul, .bx-body ol { margin:0 0 20px; padding-left:22px; }
  .bx-body li { margin:0 0 8px; }
  .bx-body strong { font-weight:700; }
  .bx-body a { color:var(--coral-500); text-decoration-thickness:2px; text-underline-offset:3px; }
  .bx-back { display:inline-flex; align-items:center; gap:6px; color:var(--ink-soft); text-decoration:none; font-weight:600; font-size:14px; }
  .bx-endcta { margin-top:56px; background:var(--grad-sunrise); border:1px solid var(--line); border-radius:var(--radius-2xl); box-shadow:var(--shadow-lg); padding:40px; text-align:center; }
  .bx-endcta h3 { font-size:var(--text-2xl); margin:0; letter-spacing:-.02em; }
  .bx-endcta p { color:var(--ink-soft); margin:10px 0 22px; }
  .bx-btn { display:inline-block; background:var(--ink); color:var(--cream); text-decoration:none; font-family:var(--font-display); font-weight:700; padding:14px 26px; border-radius:var(--radius-md); box-shadow:var(--shadow-md); }
  /* index */
  .bx-hero { text-align:center; padding:24px 0 44px; }
  .bx-hero h1 { font-size:var(--text-4xl); letter-spacing:-.03em; margin:14px 0 0; }
  .bx-hero p { color:var(--ink-soft); font-size:var(--text-md); margin:14px auto 0; max-width:44ch; }
  .bx-list { display:flex; flex-direction:column; gap:18px; }
  .bx-card { display:block; text-decoration:none; color:inherit; background:var(--paper); border:1px solid var(--line); border-radius:var(--radius-xl); box-shadow:var(--shadow-sm); padding:28px 30px; transition:transform .18s, box-shadow .22s; }
  .bx-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); }
  .bx-card h2 { font-size:var(--text-xl); letter-spacing:-.02em; margin:10px 0 8px; }
  .bx-card p { color:var(--ink-soft); margin:0; }
  .bx-foot { border-top:1px solid var(--line); margin-top:24px; }
  .bx-foot .bx-wrap { max-width:1100px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; padding-top:28px; padding-bottom:28px; font-family:var(--font-mono); font-size:13px; color:var(--ink-faint); }
  @media (max-width:560px){
    article h1,.bx-hero h1{font-size:var(--text-3xl);}
    .bx-head{padding:10px 12px;}
    .bx-btn-sm.ghost{display:none;}
    .bx-brand img{height:30px;}
  }
`;


function shell({ title, description, canonical, jsonld, body, ogType = 'website' }) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/assets/og-2026-12b.png">
<meta property="og:site_name" content="Hongix Design Labs">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/assets/og-2026-12b.png">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/bold/style.css">
${jsonld ? `<script type="application/ld+json">${jsonld.replace(/</g, '\\u003c')}</script>` : ''}
<style>${TOKENS}${BLOG_CSS}</style>
</head><body>
<header class="bx-head"><div class="bx-bar">
  <a class="bx-brand" href="/"><img src="/assets/hongix-logo.svg" alt="Hongix Design Labs"></a>
  <nav class="bx-nav"><a href="/#work">Work</a><a href="/#about">About</a><a href="/#how">How it works</a><a href="/#pricing">Pricing</a><a href="/#faq">FAQ</a><a href="/blog/" aria-current="page">Blog</a></nav>
  <div class="bx-actions"><a class="bx-btn-sm ghost" href="/#call"><i class="ph-bold ph-phone-call"></i>Book a call</a><a class="bx-btn-sm primary" href="/#teardown">Free teardown <i class="ph-bold ph-arrow-right"></i></a></div>
</div></header>
${body}
<footer class="bx-foot"><div class="bx-wrap"><span>© 2026 HONGIX DESIGN LABS</span><a href="mailto:hello@hongix.com" style="color:inherit">hello@hongix.com</a></div></footer>
</body></html>`;
}

let TOKENS = '';

function postPage(p) {
  const url = `${SITE}/blog/${p.slug}/`;
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: p.title, description: p.excerpt, datePublished: p.date,
    author: { '@type': 'Person', name: p.author },
    publisher: { '@type': 'Organization', name: 'Hongix Design Labs', logo: { '@type': 'ImageObject', url: `${SITE}/assets/favicon.png` } },
    image: `${SITE}/assets/og-2026-12b.png`, mainEntityOfPage: url,
  });
  const body = `<main class="bx-wrap"><article>
  <a class="bx-back" href="/blog/"><i class="ph-bold ph-arrow-left"></i> All posts</a>
  <div style="margin-top:22px"><span class="bx-eyebrow">${esc((p.tags[0] || 'Notes'))}</span></div>
  <h1>${esc(p.title)}</h1>
  <div class="bx-meta"><span>${fmtDate(p.date)}</span><span>·</span><span>${readTime(p.text)} min read</span><span>·</span><span>${esc(p.author)}</span>
    ${p.tags.map((t) => `<span class="bx-tag">${esc(t)}</span>`).join('')}</div>
  <div class="bx-body">${p.html}</div>
  <div class="bx-endcta">
    <h3>Curious what Gitta would change on yours?</h3>
    <p>Send your website or product and get a free 5 to 10 minute video teardown: the three things holding it back, and how to fix them.</p>
    <a class="bx-btn" href="/#teardown">Get a free teardown →</a>
  </div>
</article></main>`;
  return shell({ title: `${p.title} | Hongix`, description: p.excerpt, canonical: url, jsonld, body, ogType: 'article' });
}

function indexPage(posts) {
  const url = `${SITE}/blog/`;
  const body = `<main class="bx-wrap">
  <div class="bx-hero"><span class="bx-eyebrow">Hongix Journal</span>
    <h1>Notes on design, startups &amp; shipping fast</h1>
    <p>Field notes from a design partner for founders and growing brands.</p></div>
  <div class="bx-list">${posts.map((p) => `
    <a class="bx-card" href="/blog/${p.slug}/">
      <span class="bx-eyebrow">${esc(p.tags[0] || 'Notes')}</span>
      <h2>${esc(p.title)}</h2>
      <p>${esc(p.excerpt)}</p>
      <div class="bx-meta"><span>${fmtDate(p.date)}</span><span>·</span><span>${readTime(p.text)} min read</span></div>
    </a>`).join('')}</div>
</main>`;
  return shell({ title: 'Blog | Hongix Design Labs', description: 'Notes on design, startups, and shipping fast, from Hongix, a design partner for founders and growing brands.', canonical: url, body });
}

async function sitemap(posts) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE}/`, lastmod: today, priority: '1.0', freq: 'weekly' },
    { loc: `${SITE}/work/`, lastmod: today, priority: '0.8', freq: 'monthly' },
    { loc: `${SITE}/grande-prairie/`, lastmod: today, priority: '0.8', freq: 'monthly' },
    { loc: `${SITE}/blog/`, lastmod: today, priority: '0.8', freq: 'weekly' },
    ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}/`, lastmod: p.date || today, priority: '0.7', freq: 'monthly' })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>\n`;
  await writeFile(join(DIST, 'sitemap.xml'), xml, 'utf8');
}

// ---- run --------------------------------------------------------------------
TOKENS = await tokensCss();
const posts = await getPosts();
// Every slug becomes a folder and a URL: it must be a clean, unique path segment,
// or one post silently overwrites another (or the blog index itself).
const seen = new Map();
for (const p of posts) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) { console.error(`[blog] invalid slug "${p.slug}" (${p.title}) — aborting build.`); process.exit(1); }
  if (seen.has(p.slug)) { console.error(`[blog] duplicate slug "${p.slug}": "${seen.get(p.slug)}" and "${p.title}" — aborting build.`); process.exit(1); }
  seen.set(p.slug, p.title);
}
if ((process.env.CI || process.env.CF_PAGES) && posts.length === 0) {
  console.error('[blog] 0 posts on CI (NOTION_TOKEN/NOTION_DB missing?) — aborting build.');
  process.exit(1);
}
await mkdir(join(DIST, 'blog'), { recursive: true });
await writeFile(join(DIST, 'blog', 'index.html'), indexPage(posts), 'utf8');
for (const p of posts) {
  await mkdir(join(DIST, 'blog', p.slug), { recursive: true });
  await writeFile(join(DIST, 'blog', p.slug, 'index.html'), postPage(p), 'utf8');
}
await sitemap(posts);
console.log(`[blog] generated ${posts.length} post(s) + index, sitemap updated.`);
