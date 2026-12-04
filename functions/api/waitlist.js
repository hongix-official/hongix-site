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
                         domain is verified in Resend */

const PLANS = ['Hongix Partner', '1-Week Pilot', 'Hongix Partner + Advanced Development', 'Not sure yet'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIMEOUT_MS = 8000;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

async function readBody(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return await request.json();
  const form = await request.formData();
  return Object.fromEntries(form);
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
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
      },
    }),
  });
  if (!res.ok) throw new Error(`Notion ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

async function sendEmail(env, a) {
  if (!env.RESEND_API_KEY || !env.WAITLIST_NOTIFY_TO) throw new Error('Resend not configured');
  const rows = [['Name', a.name], ['Email', a.email], ['Plan', a.plan], ['Source', a.source]]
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
      text: `New application from hongix.com\n\nName: ${a.name}\nEmail: ${a.email}\nPlan: ${a.plan}\nSource: ${a.source}\n\nReply to this email to answer directly.`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await readBody(request); } catch { return json(400, { ok: false, error: 'bad_request' }); }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (clean(body.website, 200)) return json(200, { ok: true });

  const a = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    plan: PLANS.includes(body.plan) ? body.plan : 'Not sure yet',
    source: clean(body.source, 80) || 'hongix.com',
  };
  if (a.name.length < 2 || !EMAIL_RE.test(a.email)) return json(400, { ok: false, error: 'invalid' });

  const [notion, email] = await Promise.allSettled([saveToNotion(env, a), sendEmail(env, a)]);
  if (notion.status === 'rejected') console.error('[waitlist] notion failed:', notion.reason?.message);
  if (email.status === 'rejected') console.error('[waitlist] email failed:', email.reason?.message);

  const saved = [notion.status === 'fulfilled' && 'notion', email.status === 'fulfilled' && 'email'].filter(Boolean);
  if (saved.length === 0) return json(502, { ok: false, error: 'unavailable' });
  return json(200, { ok: true, saved });
}
