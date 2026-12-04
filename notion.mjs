/* Notion CMS source for the blog.
   Reads published rows from the Notion database and returns them in the same
   shape build-blog.mjs expects: { title, slug, date, excerpt, tags, author, html, text }.
   Used automatically when NOTION_TOKEN + NOTION_DB are set (see build-blog getPosts). */

const TOKEN = process.env.NOTION_TOKEN;
const DB = process.env.NOTION_DB;
const H = { Authorization: `Bearer ${TOKEN}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' };

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const plainOf = (rich = []) => rich.map((t) => t.plain_text).join('');
// Only real web/mail/phone links and site-relative paths survive; anything else
// (javascript:, data:, …) is dropped so editor content can't inject script.
const safeHref = (u) => {
  const v = String(u || '').trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(v) ? v : '';
};
const slugify = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// property readers (tolerant of type differences, e.g. Tags as select or multi_select)
const txt = (p) => !p ? '' : (p[p.type] && Array.isArray(p[p.type]) ? p[p.type].map((t) => t.plain_text).join('') : '');
const pick = (props, name) => props[name] || props[name?.toLowerCase()];
const statusName = (p) => !p ? '' : p.type === 'status' ? (p.status?.name || '') : p.type === 'select' ? (p.select?.name || '') : '';
const tagNames = (p) => !p ? [] : p.type === 'multi_select' ? p.multi_select.map((s) => s.name) : p.type === 'select' ? (p.select ? [p.select.name] : []) : [];

// Notion API call with a timeout and retries on rate limits / transient 5xx,
// so one blip doesn't fail a production build.
async function api(url, opts, attempt = 1) {
  let r;
  try {
    r = await fetch(url, { headers: H, ...opts, signal: AbortSignal.timeout(20000) });
  } catch (e) {
    if (attempt < 4) { await sleep(1000 * attempt); return api(url, opts, attempt + 1); }
    throw new Error(`Notion request failed: ${e.message}`);
  }
  if ((r.status === 429 || r.status >= 500) && attempt < 4) {
    const wait = Number(r.headers.get('retry-after')) * 1000 || 1000 * 2 ** attempt;
    await sleep(Math.min(wait, 15000));
    return api(url, opts, attempt + 1);
  }
  const body = await r.text();
  let j;
  try { j = JSON.parse(body); } catch { throw new Error(`Notion ${r.status}: non-JSON response`); }
  if (!r.ok || j.object === 'error') throw new Error(`Notion ${j.status || r.status} ${j.code || ''}: ${j.message || ''}`);
  return j;
}
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// rich_text[] -> inline HTML (bold/italic/code/strikethrough/links)
function inline(rich = []) {
  return rich.map((t) => {
    // Newlines inside a cell/line (Notion soft breaks) become <br>.
    let s = esc(t.plain_text).replace(/\n/g, '<br>');
    const a = t.annotations || {};
    if (a.code) s = `<code>${s}</code>`;
    if (a.bold) s = `<strong>${s}</strong>`;
    if (a.italic) s = `<em>${s}</em>`;
    if (a.strikethrough) s = `<s>${s}</s>`;
    // Any Notion text/background color becomes the brand highlight marker.
    if (a.color && a.color !== 'default') s = `<span class="bx-hl">${s}</span>`;
    const href = safeHref(t.href);
    if (href) s = `<a href="${esc(href)}" rel="noopener">${s}</a>`;
    return s;
  }).join('');
}

async function fetchChildren(blockId) {
  const out = [];
  let cursor;
  do {
    const url = `https://api.notion.com/v1/blocks/${blockId}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`;
    const j = await api(url);
    out.push(...j.results);
    cursor = j.has_more ? j.next_cursor : null;
  } while (cursor);
  return out;
}

// Notion table block -> HTML table (cells hold rich text only). First row is a
// header when has_column_header is set. Wrapped so wide tables scroll on mobile.
async function tableToHtml(block) {
  const rows = (await fetchChildren(block.id)).filter((r) => r.type === 'table_row');
  const hasHeader = block.table?.has_column_header;
  const trs = rows.map((r, ri) => {
    const cells = (r.table_row?.cells || []).map((cell) => {
      const tag = hasHeader && ri === 0 ? 'th' : 'td';
      return `<${tag}>${inline(cell)}</${tag}>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
  return `<div class="bx-table-wrap"><table class="bx-table">${trs}</table></div>`;
}

// Block tree -> HTML. Recurses into children (nested lists, toggles, columns,
// quotes/callouts, synced blocks) so nothing an editor nests is silently lost.
const UNHANDLED = new Set();

async function childrenHtml(b) {
  return b.has_children ? renderBlocks(await fetchChildren(b.id)) : '';
}

async function renderBlocks(blocks) {
  const out = [];
  let listBuf = null, listTag = null;
  const flush = () => { if (listBuf) { out.push(`<${listTag}>${listBuf}</${listTag}>`); listBuf = null; listTag = null; } };

  for (const b of blocks) {
    const t = b.type;
    const d = b[t] || {};
    if (t === 'bulleted_list_item' || t === 'numbered_list_item') {
      const tag = t === 'bulleted_list_item' ? 'ul' : 'ol';
      if (listTag && listTag !== tag) flush();
      listTag = tag; listBuf = (listBuf || '') + `<li>${inline(d.rich_text)}${await childrenHtml(b)}</li>`;
      continue;
    }
    flush();
    if (t === 'paragraph') { const h = inline(d.rich_text); if (h.trim()) out.push(`<p>${h}</p>`); const c = await childrenHtml(b); if (c) out.push(c); }
    else if (t === 'heading_1' || t === 'heading_2') { out.push(`<h2>${inline(d.rich_text)}</h2>`); if (d.is_toggleable) out.push(await childrenHtml(b)); }
    else if (t === 'heading_3') { out.push(`<h3>${inline(d.rich_text)}</h3>`); if (d.is_toggleable) out.push(await childrenHtml(b)); }
    else if (t === 'quote' || t === 'callout') out.push(`<blockquote>${inline(d.rich_text)}${await childrenHtml(b)}</blockquote>`);
    else if (t === 'toggle') out.push(`<p><strong>${inline(d.rich_text)}</strong></p>${await childrenHtml(b)}`);
    else if (t === 'column_list' || t === 'column' || t === 'synced_block') out.push(await childrenHtml(b));
    else if (t === 'code') out.push(`<pre><code>${esc(plainOf(d.rich_text))}</code></pre>`);
    else if (t === 'divider') out.push('<hr>');
    else if (t === 'to_do') out.push(`<p>${d.checked ? '☑' : '☐'} ${inline(d.rich_text)}</p>`);
    else if (t === 'image') {
      const src = d.type === 'external' ? d.external?.url : d.file?.url;
      if (src && /^https?:\/\//i.test(src)) out.push(`<img src="${esc(src)}" alt="${esc(plainOf(d.caption))}" loading="lazy">`);
    }
    else if (t === 'bookmark' || t === 'embed' || t === 'link_preview' || t === 'video') {
      const url = safeHref(d.url || d.external?.url);
      if (url) out.push(`<p><a href="${esc(url)}" rel="noopener">${esc(plainOf(d.caption) || url)}</a></p>`);
    }
    else if (t === 'table') out.push(await tableToHtml(b));
    else if (t !== 'unsupported' && t !== 'child_page' && t !== 'child_database' && t !== 'table_of_contents' && t !== 'breadcrumb') UNHANDLED.add(t);
  }
  flush();
  return out.filter(Boolean).join('\n');
}

async function blocksToHtml(pageId) {
  return renderBlocks(await fetchChildren(pageId));
}

const slugOf = (raw, title, id) => slugify(raw) || slugify(title) || `post-${String(id).replace(/-/g, '').slice(0, 8)}`;

export async function fetchNotionPosts() {
  const posts = [];
  let cursor;
  do {
    const j = await api(`https://api.notion.com/v1/databases/${DB}/query`, {
      method: 'POST',
      body: JSON.stringify({ start_cursor: cursor, page_size: 100 }),
    });
    for (const row of j.results) {
      const pr = row.properties;
      const titleKey = Object.keys(pr).find((k) => pr[k].type === 'title');
      const title = txt(pr[titleKey]) || 'Untitled';
      // Live only when Status is "Published" (dedicated blog Select property).
      const status = statusName(pick(pr, 'Status')).toLowerCase();
      if (!['published', 'live'].includes(status)) continue;

      const html = await blocksToHtml(row.id);
      const plain = unesc(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
      const excerptCol = txt(pick(pr, 'Excerpt'));
      posts.push({
        title,
        slug: slugOf(txt(pick(pr, 'Slug')), title, row.id),
        date: (pick(pr, 'Date')?.date?.start || row.created_time || '').slice(0, 10),
        excerpt: excerptCol || plain.slice(0, 180),
        tags: tagNames(pick(pr, 'Tags')),
        author: txt(pick(pr, 'Author')) || 'Gitta Ayu Putri',
        html,
        text: plain,
      });
    }
    cursor = j.has_more ? j.next_cursor : null;
  } while (cursor);

  if (UNHANDLED.size) console.warn(`[blog] Notion block types not rendered: ${[...UNHANDLED].join(', ')}`);
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}
