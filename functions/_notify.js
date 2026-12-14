/* Instant push for new leads: Discord (webhook) and Telegram (bot), both optional.
   Files starting with "_" are not routes in Pages Functions, so this is a shared helper.

   Env (Pages → Settings → Variables and Secrets, production):
     DISCORD_WEBHOOK_URL   channel webhook URL
     TELEGRAM_BOT_TOKEN    token from @BotFather
     TELEGRAM_CHAT_ID      chat (or group) id the bot posts to

   Only the essentials go out (who, what, email, Notion link); phone and the message
   stay in Notion and the email. A push failure never affects the visitor's request. */

const TIMEOUT_MS = 6000;

async function discord(env, text) {
  if (!env.DISCORD_WEBHOOK_URL) return 'skipped';
  const res = await fetch(env.DISCORD_WEBHOOK_URL, {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: text.slice(0, 1900), allowed_mentions: { parse: [] } }),
  });
  if (!res.ok) throw new Error(`Discord ${res.status}`);
  return 'sent';
}

async function telegram(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return 'skipped';
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: text.slice(0, 3900), disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}`);
  return 'sent';
}

/** lines: array of strings (falsy entries dropped). Never throws. */
export async function notifyPush(env, tag, lines) {
  const text = lines.filter(Boolean).join('\n');
  const [d, t] = await Promise.allSettled([discord(env, text), telegram(env, text)]);
  if (d.status === 'rejected') console.error(`[${tag}] discord failed:`, d.reason?.message);
  if (t.status === 'rejected') console.error(`[${tag}] telegram failed:`, t.reason?.message);
}
