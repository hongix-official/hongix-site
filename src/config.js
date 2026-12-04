// ============================================================
//  Hongix site configuration
// ============================================================

// Waitlist backend — Cloudflare Pages Function (functions/api/waitlist.js).
// Saves each application to Notion and emails a notification (two paths).
export const WAITLIST_ENDPOINT = "/api/waitlist";

// Cloudflare Turnstile site key (public). Empty = widget off. Must be set together
// with the TURNSTILE_SECRET secret in Cloudflare Pages, or submissions are rejected.
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGgPf12a6wH81ySP";

// cal.com booking handle (used by the Book-a-call section).
export const CAL_LINK = "hongix-design-labs/15min";
