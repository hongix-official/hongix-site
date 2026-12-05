/* Waitlist modal — collects Name, Email, Plan and posts to /api/waitlist
   (functions/api/waitlist.js), which saves to Notion and emails a notification.

   React is provided as a global (window.React) by the vendored UMD build,
   so we reference it bare, matching the design's section files. */
import { WAITLIST_ENDPOINT, TURNSTILE_SITE_KEY } from './config.js';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-z]{2,}$/i; // same rule as functions/api/waitlist.js

// Load Cloudflare Turnstile once, only when the modal first opens.
let turnstileReady = null;
function loadTurnstile() {
  if (!turnstileReady) {
    turnstileReady = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = () => resolve(window.turnstile);
      s.onerror = () => { turnstileReady = null; reject(new Error('turnstile load failed')); };
      document.head.appendChild(s);
    });
  }
  return turnstileReady;
}

const FALLBACK_MSG = 'Something went wrong sending your details. Please email hello@hongix.com and we will get back to you.';

const TEARDOWN = 'Free design teardown';
const PLANS = ['Hongix Partner', '1-Week Pilot', 'Hongix Partner + Advanced Development', TEARDOWN, 'Not sure yet'];

// Modal title + subtitle adapt to the plan the visitor arrived with (or picks).
const PLAN_COPY = {
  '1-Week Pilot': {
    title: 'Start a pilot',
    sub: "Tell us about your goal and we'll set up a quick kickoff call to scope your pilot week.",
  },
  'Hongix Partner': {
    title: 'Apply for a founding spot',
    sub: "Two founding spots at $1,999/month. Tell us a little about you and we'll be in touch.",
  },
  'Hongix Partner + Advanced Development': {
    title: 'Apply for a founding spot',
    sub: "Two founding spots at $1,999/month. Tell us about your project and we'll be in touch.",
  },
  [TEARDOWN]: {
    title: 'Get a free design teardown',
    sub: "Share your website or product. Gitta records a short video on the three things holding it back, and how to fix them. Free, no strings.",
  },
  'Not sure yet': {
    title: "Let's work together",
    sub: "Tell us a little about what you're building and we'll point you to the right fit.",
  },
};

const field = {
  width: '100%', fontFamily: 'var(--font-body)', fontSize: 15.5, color: 'var(--ink)',
  background: 'var(--paper)', border: '1.5px solid var(--line-strong)', borderRadius: 'var(--radius-sm)',
  padding: '12px 14px', outline: 'none', boxSizing: 'border-box',
};
const label = {
  display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
  letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 7,
};

export function WaitlistModal({ open, plan, onClose }) {
  const { Button } = window.HongixDesignSystem_ffb926;
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [link, setLink] = React.useState('');
  const [choice, setChoice] = React.useState(plan || PLANS[0]);
  const [status, setStatus] = React.useState('idle'); // idle | submitting | done | error
  const [error, setError] = React.useState('');
  const [trap, setTrap] = React.useState(''); // honeypot
  const [token, setToken] = React.useState('');
  const widgetRef = React.useRef(null);

  React.useEffect(() => {
    if (open) {
      setChoice(plan || PLANS[0]);
      setStatus('idle');
      setError('');
    }
  }, [open, plan]);

  // Turnstile: render the (usually invisible) check while the form is showing.
  React.useEffect(() => {
    if (!open || !TURNSTILE_SITE_KEY || status === 'done') return;
    let id = null, cancelled = false;
    setToken('');
    loadTurnstile().then((ts) => {
      if (cancelled || !widgetRef.current) return;
      id = ts.render(widgetRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        appearance: 'interaction-only',
        callback: (t) => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    }).catch(() => {});
    return () => { cancelled = true; if (id !== null && window.turnstile) window.turnstile.remove(id); };
  }, [open, status === 'done']);

  // Close on Escape
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const emailValid = EMAIL_RE.test(email.trim());
  const needsLink = choice === TEARDOWN;
  const linkValid = !needsLink || /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(link.trim());
  const canSubmit = name.trim().length > 1 && emailValid && linkValid && status !== 'submitting';

  const submit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    if (TURNSTILE_SITE_KEY && !token) {
      setStatus('error');
      setError('Still checking you are human. Please try again in a moment, or email hello@hongix.com.');
      return;
    }
    setStatus('submitting');
    setError('');
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), plan: choice, link: needsLink ? link.trim() : '', source: 'hongix.com', hx_trap: trap, turnstile: token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(FALLBACK_MSG);
      if (TURNSTILE_SITE_KEY && window.turnstile) { window.turnstile.reset(); setToken(''); }
    }
  };

  const copy = PLAN_COPY[choice] || PLAN_COPY['Hongix Partner'];

  return (
    <div onClick={onClose} role="dialog" aria-modal="true" aria-label={copy.title}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(28,22,6,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', padding: 'var(--space-7)', maxWidth: 420, width: '100%', position: 'relative' }}>
        <button onClick={onClose} aria-label="Close"
          style={{ position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: 999, border: '1px solid var(--line)', background: 'var(--paper)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-soft)' }}>
          <i className="ph-bold ph-x" />
        </button>

        {status === 'done' ? (
          <div style={{ textAlign: 'center', padding: '8px 4px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, background: 'var(--mint-300)', border: '1px solid var(--line)', borderRadius: 999, fontSize: 32, marginBottom: 14 }}><i className="ph-bold ph-check-circle" /></span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, margin: '0 0 8px' }}>Application received</h3>
            <p style={{ color: 'var(--ink-soft)', margin: '0 0 20px' }}>
              Thanks{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}. We'll be in touch about your <strong style={{ color: 'var(--ink)' }}>{choice}</strong> shortly.
            </p>
            <Button variant="primary" size="lg" full onClick={onClose}>Done</Button>
          </div>
        ) : (
          <>
            <img src="/assets/favicon.svg" alt="" style={{ width: 48, height: 48, marginBottom: 14, borderRadius: 12 }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, margin: '0 0 6px' }}>{copy.title}</h3>
            <p style={{ color: 'var(--ink-soft)', margin: '0 0 22px' }}>{copy.sub}</p>

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <input type="text" name="hx_trap" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div>
                <label htmlFor="wl-name" style={label}>Name</label>
                <input id="wl-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Cooper" autoComplete="name" style={field} />
              </div>
              <div>
                <label htmlFor="wl-email" style={label}>Email</label>
                <input id="wl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" autoComplete="email" style={field} />
              </div>
              <div>
                <label htmlFor="wl-plan" style={label}>Interested in</label>
                <select id="wl-plan" value={choice} onChange={(e) => setChoice(e.target.value)} style={{ ...field, appearance: 'none', cursor: 'pointer' }}>
                  {PLANS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              {needsLink && (
                <div>
                  <label htmlFor="wl-link" style={label}>Website or product link</label>
                  <input id="wl-link" type="text" inputMode="url" autoCapitalize="off" spellCheck={false} value={link} onChange={(e) => setLink(e.target.value)} placeholder="acme.com" autoComplete="url" style={field} />
                </div>
              )}

              {status === 'error' && (
                <p style={{ margin: 0, color: 'var(--danger)', fontSize: 14, fontWeight: 600 }}>{error}</p>
              )}

              {TURNSTILE_SITE_KEY && <div ref={widgetRef} />}

              <div style={{ marginTop: 2 }}>
                <Button type="submit" variant="primary" size="lg" full iconRight="ph-arrow-right" disabled={!canSubmit}>
                  {status === 'submitting' ? 'Sending…' : needsLink ? 'Request teardown' : 'Apply'}
                </Button>
              </div>
              <p style={{ margin: 0, textAlign: 'center', fontSize: 12.5, color: 'var(--ink-faint)' }}>
                {needsLink ? "No spam. We'll only email you about your teardown." : "No spam. We'll only email you about your spot."}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
