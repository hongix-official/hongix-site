/* POST /api/waitlist — Cloudflare Pages Function behind the waitlist modal.

   Each application goes down two independent paths so one outage never loses a lead:
     1. Notion  — a row in the "Hongix Waitlist" database (NOTION_TOKEN + WAITLIST_DB)
     2. Email   — a notification via Resend (RESEND_API_KEY + WAITLIST_NOTIFY_TO)
   The request succeeds if at least one path succeeds. If both fail, the visitor
   gets an error with a direct email fallback instead of a false "received".

   Env (Pages → Settings → Variables and Secrets, production):
     NOTION_TOKEN        shared with the blog build
     WAITLIST_DB         Notion database id of "Hongix Waitlist"
     RESEND_API_KEY      Resend API key
     WAITLIST_NOTIFY_TO  inbox that receives notifications (must be the Resend
                         account email while sending from onboarding@resend.dev)
     WAITLIST_FROM       optional, e.g. "Hongix <waitlist@hongix.com>" once a
                         domain is verified in Resend
     DISCORD_WEBHOOK_URL, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID  optional instant push (functions/_notify.js)
     TURNSTILE_SECRET    optional; when set, every submission must carry a valid
                         Cloudflare Turnstile token (site key in src/config.js) */

import { notifyPush } from '../_notify.js';

const TEARDOWN = 'Free design teardown';
const PLANS = ['Hongix Partner', '1-Week Pilot', 'Hongix Partner + Advanced Development', 'Not sure yet', TEARDOWN];
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-z]{2,}$/i;
const TIMEOUT_MS = 8000;
const MAX_BODY = 8 * 1024;
const ORIGIN_OK = /^https:\/\/(www\.)?hongix\.com$|^https:\/\/[a-z0-9-]+\.hongix\.pages\.dev$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// JSON only: a cross-site HTML form can't send it without a CORS preflight,
// which this endpoint never grants.
async function readBody(request) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  const raw = await request.text();
  if (raw.length > MAX_BODY) return null;
  const body = JSON.parse(raw);
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
}

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true; // not configured yet
  if (typeof token !== 'string' || !token) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
    const j = await r.json();
    if (!j.success) console.warn('[waitlist] turnstile rejected:', (j['error-codes'] || []).join(','));
    return j.success === true;
  } catch (e) {
    console.error('[waitlist] turnstile verify failed:', e.message);
    return false;
  }
}

// Accept "acme.com" or a full http(s) URL; anything else is dropped.
function normalizeLink(v) {
  if (!v) return '';
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withScheme);
    return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.toString() : '';
  } catch { return ''; }
}

const clean = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const escHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function saveToNotion(env, a) {
  if (!env.NOTION_TOKEN || !env.WAITLIST_DB) throw new Error('Notion not configured');
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${env.NOTION_TOKEN}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      parent: { database_id: env.WAITLIST_DB },
      properties: {
        Name: { title: [{ text: { content: a.name } }] },
        Email: { email: a.email },
        Plan: { select: { name: a.plan } },
        Status: { select: { name: 'New' } },
        Source: { rich_text: [{ text: { content: a.source } }] },
        ...(a.link ? { Link: { url: a.link } } : {}),
      },
    }),
  });
  if (!res.ok) throw new Error(`Notion ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return (await res.json().catch(() => ({}))).url || '';
}

async function sendEmail(env, a) {
  if (!env.RESEND_API_KEY || !env.WAITLIST_NOTIFY_TO) throw new Error('Resend not configured');
  const rows = [['Name', a.name], ['Email', a.email], ['Plan', a.plan], ...(a.link ? [['Link', a.link]] : []), ['Source', a.source]]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${escHtml(v)}</b></td></tr>`)
    .join('');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.WAITLIST_FROM || 'Hongix Waitlist <onboarding@resend.dev>',
      to: [env.WAITLIST_NOTIFY_TO],
      reply_to: a.email,
      subject: `[Hongix Waitlist] ${a.name} · ${a.plan}`,
      html: `<p>New application from hongix.com</p><table>${rows}</table><p style="color:#888">Reply to this email to answer ${escHtml(a.name)} directly.</p>`,
      text: `New application from hongix.com\n\nName: ${a.name}\nEmail: ${a.email}\nPlan: ${a.plan}\n${a.link ? `Link: ${a.link}\n` : ''}Source: ${a.source}\n\nReply to this email to answer directly.`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get('origin');
  if (origin && !ORIGIN_OK.test(origin)) return json(403, { ok: false, error: 'origin' });

  let body;
  try { body = await readBody(request); } catch { body = null; }
  if (!body) return json(400, { ok: false, error: 'bad_request' });

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots,
  // but log it so a false positive would be visible in the Functions logs.
  if (clean(body.hx_trap, 200)) {
    console.warn('[waitlist] honeypot hit, dropped:', clean(body.email, 200));
    return json(200, { ok: true });
  }

  if (!(await verifyTurnstile(env, body.turnstile, request.headers.get('cf-connecting-ip')))) {
    return json(403, { ok: false, error: 'challenge' });
  }

  const a = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    plan: PLANS.includes(body.plan) ? body.plan : 'Not sure yet',
    source: clean(body.source, 80) || 'hongix.com',
    link: normalizeLink(clean(body.link, 300)),
  };
  if (a.name.length < 2 || !EMAIL_RE.test(a.email)) return json(400, { ok: false, error: 'invalid' });
  if (a.plan === TEARDOWN && !a.link) return json(400, { ok: false, error: 'invalid_link' });

  const [notion, email] = await Promise.allSettled([saveToNotion(env, a), sendEmail(env, a)]);
  if (notion.status === 'rejected') console.error('[waitlist] notion failed:', notion.reason?.message);
  if (email.status === 'rejected') console.error('[waitlist] email failed:', email.reason?.message);

  context.waitUntil(notifyPush(env, 'waitlist', [
    `🆕 ${a.plan} · ${a.name}`,
    `${a.email}${a.link ? ' · ' + a.link : ''}`,
    notion.status === 'fulfilled' && notion.value ? `Notion: ${notion.value}` : 'Notion save failed, check email',
  ]));

  const saved = [notion.status === 'fulfilled' && 'notion', email.status === 'fulfilled' && 'email'].filter(Boolean);
  if (saved.length === 0) return json(502, { ok: false, error: 'unavailable' });
  return json(200, { ok: true, saved });
}
