/* POST /api/local-inquiry — the contact form on /grande-prairie (Hongix Local).

   Same two paths and secrets as /api/waitlist, so one outage never loses a lead:
     1. Notion — a row in the "Hongix Waitlist" database (NOTION_TOKEN + WAITLIST_DB).
        Plan = "Local · <service>", Source = "hongix.com/grande-prairie"; business,
        phone and message go in the page body (no new database columns needed).
     2. Email  — a notification via Resend (RESEND_API_KEY + WAITLIST_NOTIFY_TO).
   3. Push    — Discord + Telegram (functions/_notify.js), when their secrets are set.
   Spam protection: honeypot field + Cloudflare Turnstile (when TURNSTILE_SECRET is set). */

import { notifyPush } from '../_notify.js';

const SERVICES = ['Founding Client Program', 'One-Page Website', 'Essential Website', 'Professional Website', 'Custom Website', 'I already have a website', 'Website Care', 'Website Core', 'Website Plus', 'Branding and Marketing Design', 'Other'];
const SUPPORT = ['Website Care', 'Website Core', 'Website Plus', 'Not sure yet', 'None for now'];
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-z]{2,}$/i;
const TIMEOUT_MS = 8000;
const MAX_BODY = 16 * 1024;
const ORIGIN_OK = /^https:\/\/(www\.)?hongix\.com$|^https:\/\/[a-z0-9-]+\.hongix\.pages\.dev$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

async function readBody(request) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  const raw = await request.text();
  if (raw.length > MAX_BODY) return null;
  const body = JSON.parse(raw);
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
}

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true;
  if (typeof token !== 'string' || !token) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
    const j = await r.json();
    if (!j.success) console.warn('[local] turnstile rejected:', (j['error-codes'] || []).join(','));
    return j.success === true;
  } catch (e) {
    console.error('[local] turnstile verify failed:', e.message);
    return false;
  }
}

function normalizeLink(v) {
  if (!v) return '';
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withScheme);
    return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.toString() : '';
  } catch { return ''; }
}

const clean = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');
const escHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const para = (text) => ({ object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: text.slice(0, 1900) } }] } });

async function saveToNotion(env, a) {
  if (!env.NOTION_TOKEN || !env.WAITLIST_DB) throw new Error('Notion not configured');
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { Authorization: `Bearer ${env.NOTION_TOKEN}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      parent: { database_id: env.WAITLIST_DB },
      properties: {
        Name: { title: [{ text: { content: `${a.name} · [Local] ${a.business}` } }] },
        Email: { email: a.email },
        Plan: { select: { name: `Local · ${a.planTag}` } },
        Status: { select: { name: 'New' } },
        Source: { rich_text: [{ text: { content: 'hongix.com/grande-prairie' } }] },
        ...(a.website ? { Link: { url: a.website } } : {}),
      },
      children: [
        para(`Business: [Local] ${a.business}`),
        para(`Phone: ${a.phone || '—'}`),
        para(`Website: ${a.service}`),
        para(`Monthly support: ${a.support}`),
        ...(a.design ? [para('Also interested in branding and marketing design')] : []),
        para(a.message || '(no message)'),
      ],
    }),
  });
  if (!res.ok) throw new Error(`Notion ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return (await res.json().catch(() => ({}))).url || '';
}

async function sendEmail(env, a) {
  if (!env.RESEND_API_KEY || !env.WAITLIST_NOTIFY_TO) throw new Error('Resend not configured');
  const fields = [['Name', a.name], ['Business', `[Local] ${a.business}`], ['Email', a.email], ['Phone', a.phone || '—'], ['Website', a.website || '—'], ['Website', a.service], ['Monthly support', a.support], ['Other design work', a.design ? 'Branding and marketing design' : '—']];
  const rows = fields.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${escHtml(v)}</b></td></tr>`).join('');
  const msgHtml = escHtml(a.message || '(no message)').replace(/\n/g, '<br>');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.WAITLIST_FROM || 'Hongix Waitlist <onboarding@resend.dev>',
      to: [env.WAITLIST_NOTIFY_TO],
      reply_to: a.email,
      subject: `[Hongix Local] ${a.name} · ${a.business} · ${a.service} + ${a.support}`,
      html: `<p>New inquiry from hongix.com/grande-prairie</p><table>${rows}</table><p style="margin-top:16px;color:#666">About their business</p><p>${msgHtml}</p><p style="color:#888">Reply to this email to answer ${escHtml(a.name)} directly.</p>`,
      text: `New inquiry from hongix.com/grande-prairie\n\n${fields.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nAbout their business:\n${a.message || '(no message)'}\n\nReply to this email to answer directly.`,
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

  if (clean(body.hx_trap, 200)) {
    console.warn('[local] honeypot hit, dropped:', oneLine(body.email, 200));
    return json(200, { ok: true });
  }

  if (!(await verifyTurnstile(env, body.turnstile, request.headers.get('cf-connecting-ip')))) {
    return json(403, { ok: false, error: 'challenge' });
  }

  const a = {
    name: oneLine(body.name, 120),
    business: oneLine(body.business, 160),
    email: oneLine(body.email, 200),
    phone: oneLine(body.phone, 40),
    website: normalizeLink(oneLine(body.website, 300)),
    service: SERVICES.includes(body.service) ? body.service : 'Other',
    message: clean(body.message, 4000),
    support: SUPPORT.includes(body.support) ? body.support : 'Not sure yet',
    design: body.design === true,
  };
  // Filed under the website they want, or under their monthly plan if they already have a site.
  a.planTag = a.service === 'I already have a website' && ['Website Care', 'Website Core', 'Website Plus'].includes(a.support) ? a.support : a.service;
  if (a.name.length < 2 || a.business.length < 2 || !EMAIL_RE.test(a.email)) return json(400, { ok: false, error: 'invalid' });

  const [notion, email] = await Promise.allSettled([saveToNotion(env, a), sendEmail(env, a)]);
  if (notion.status === 'rejected') console.error('[local] notion failed:', notion.reason?.message);
  if (email.status === 'rejected') console.error('[local] email failed:', email.reason?.message);

  context.waitUntil(notifyPush(env, 'local', [
    `🆕 [Local] ${a.business} · ${a.name}`,
    `${a.service} + ${a.support}${a.design ? ' + design' : ''} · ${a.email}`,
    notion.status === 'fulfilled' && notion.value ? `Notion: ${notion.value}` : 'Notion save failed, check email',
  ]));

  const saved = [notion.status === 'fulfilled' && 'notion', email.status === 'fulfilled' && 'email'].filter(Boolean);
  if (saved.length === 0) return json(502, { ok: false, error: 'unavailable' });
  return json(200, { ok: true, saved });
}
