/* Hongix website — Pricing, Faq, BookCall (cal.com), Footer. */
const { Button: Btn4, Badge: Badge4, PriceCard, FaqItem, Input: Input4 } = window.HongixDesignSystem_ffb926;
const SH4 = window.SectionHead;

/* Card 1 — 1-Week Pilot: a credible paid entry engagement, framed as a week of
   partner work (not a one-off deliverable) that credits fully toward Partner.
   Built from the design-system hx-price classes so it matches PriceCard visually,
   with a "One-time" prefix + consultation note the PriceCard slots can't express. */
/* Shared eyebrow above each price — a full-width row so the big number below it
   lands on the same baseline across the Sprint and Partner cards. */
const PRICE_EYEBROW = { width: '100%', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-soft)' };
const DESC_MINH = 66; // reserve ~3 lines so both card descriptions align

/* Step label above each rung, so the three options read as an optional sequence
   (teardown → pilot → partner) without turning the section into anything but pricing. */
function StepLabel({ n, text, extra }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', width: '100%' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: '50%', background: 'var(--ink)', color: 'var(--cream)', fontSize: 11, letterSpacing: 0 }}>{n}</span>
        Step {n} · {text}
      </span>
      {extra}
    </div>
  );
}

const SPRINT_FEATURES = [
  'One landing page, product flow, or pitch deck',
  'Scope locked in a kickoff call',
  'Senior design, no handoffs',
  'First draft in 48 hours on average',
  'Full $499 credited to your first Partner month',
];

function SprintCard({ onNav }) {
  return (
    <div className="hx-price">
      <StepLabel n="2" text="One week" />
      <Badge4 tone="coral" dot>Best for first-time clients</Badge4>
      <div>
        <h3 className="hx-price__name">1-Week Pilot</h3>
        <p className="hx-price__desc" style={{ minHeight: DESC_MINH }}>One clear goal and one week of senior partner work: a landing page, a product flow, or a pitch deck. No retainer required.</p>
      </div>
      <div className="hx-price__amount">
        <span style={PRICE_EYEBROW}>One-time</span>
        <span className="hx-price__now">$499</span>
        <span className="hx-price__per">USD / one week</span>
      </div>
      <hr className="hx-price__hr" />
      <ul className="hx-price__list" style={{ flex: '0 0 auto' }}>
        {SPRINT_FEATURES.map((f, i) => (
          <li key={i}><span className="hx-price__check"><i className="ph-bold ph-check" aria-hidden="true" /></span>{f}</li>
        ))}
      </ul>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '.02em', color: 'var(--ink-faint)', margin: '-4px 0 0' }}>Includes Figma file + Loom walkthrough</p>
      <div style={{ flex: '1 0 auto' }} />
      <Btn4 variant="primary" size="lg" full iconRight="ph-arrow-right" onClick={() => onNav('waitlist', '1-Week Pilot')}>Start a pilot</Btn4>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink-soft)', textAlign: 'center', margin: 0, minHeight: 42, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>A real week of work before committing to an ongoing partnership. One pilot per company.</p>
    </div>
  );
}

/* Card 2 — Hongix Partner: the premium ongoing offer. Built with the same hx-price
   structure as SprintCard (matching eyebrow + description height) so the two prices
   line up, plus the featured gradient to make it the visual anchor. */
const PARTNER_FEATURES = [
  'Product, launch & growth design',
  'Website builds included (Framer, Webflow)',
  'Avg. 48-hour delivery',
  'Work directly with the founder',
  'Request as much as you need',
  'Pause or cancel anytime',
  'Pilot fee credited toward your first month',
  '75% first-week refund for new partners',
];

function PartnerCard({ onNav }) {
  return (
    <div className="hx-price hx-price--feature">
      <StepLabel n="3" text="Ongoing" extra={<span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Already sure? Start here.</span>} />
      <Badge4 tone="ink" dot>Founding Partner · 2 spots</Badge4>
      <div>
        <h3 className="hx-price__name">Hongix Partner</h3>
        <p className="hx-price__desc" style={{ minHeight: DESC_MINH }}>Your dedicated senior design partner for product, launch, and growth. <strong style={{ color: 'var(--ink)', fontWeight: 700 }}>No hiring, no management. Just senior design when you need it.</strong></p>
      </div>
      <div className="hx-price__amount">
        <span style={PRICE_EYEBROW}>Founding rate</span>
        <span className="hx-price__was">$2,999</span>
        <span className="hx-price__now">$1,999</span>
        <span className="hx-price__per">USD / month</span>
      </div>
      <hr className="hx-price__hr" />
      <ul className="hx-price__list">
        {PARTNER_FEATURES.map((f, i) => (
          <li key={i}><span className="hx-price__check"><i className="ph-bold ph-check" aria-hidden="true" /></span>{f}</li>
        ))}
      </ul>
      <Btn4 variant="ink" size="lg" full iconRight="ph-arrow-right" onClick={() => onNav('waitlist', 'Hongix Partner')}>Apply for a founding spot</Btn4>
      <p className="hx-price__note" style={{ margin: 0, minHeight: 42, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Founding rate held for six months from your start date, then $2,999 · two partners at a time</p>
    </div>
  );
}

/* Slim first rung: the free teardown, spanning both cards. */
function TeardownRow({ onNav }) {
  return (
    <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', padding: '20px 26px' }}>
      <span style={{ flex: 'none', width: 46, height: 46, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--yellow-300)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', fontSize: 22 }}><i className="ph-bold ph-video-camera" /></span>
      <div style={{ flex: '1 1 200px', minWidth: 0 }}>
        <div style={{ marginBottom: 6 }}><StepLabel n="1" text="Free" /></div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <h3 className="hx-price__name" style={{ margin: 0 }}>Free design teardown</h3>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--ink-soft)' }}>$0 · no call needed</span>
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 14.5, color: 'var(--ink-soft)' }}>A 5 to 10 minute video on the three things holding your site or product back, and how to fix them.</p>
      </div>
      <Btn4 variant="ghost" size="md" iconRight="ph-arrow-right" onClick={() => onNav('teardown')}>Request a teardown</Btn4>
    </div>
  );
}

function Pricing({ refEl, onNav }) {
  return (
    <section id="pricing" ref={refEl} className="hx-section">
      <div className="hx-container">
        <SH4 align="center" eyebrow="Pricing" title={<>Start small, <span className="hx-serif">then go further</span>.</>}
          maxw="none" sub="Three steps, each one optional. Move on only when the work has earned it." />
        <div className="hx-price-grid" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', maxWidth: 980, margin: '0 auto', alignItems: 'stretch' }}>
          <TeardownRow onNav={onNav} />
          <SprintCard onNav={onNav} />
          <PartnerCard onNav={onNav} />
          {/* Desktop-only arrow between step 2 and step 3. */}
          <span className="hx-price-arrow" aria-hidden="true"><i className="ph-bold ph-arrow-right" /></span>
        </div>
        <p style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--ink-soft)', margin: 'var(--space-5) auto 0', maxWidth: 560 }}>
          Submit as many requests as you like. We work one active request at a time, so every deliverable gets senior focus. Start with a pilot and the full $499 comes off your first month. Six months after their start date, founding partners move to the standard $2,999 rate or a custom agreement.
        </p>
        <p style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--ink-soft)', margin: 'var(--space-3) auto 0', maxWidth: 560 }}>
          Marketing sites and landing pages in Framer or Webflow are included. Heavier builds (custom code, integrations, migrations or e-commerce) are scoped together and quoted before any work starts.
        </p>
      </div>
    </section>
  );
}

const FAQS = [
  ["Why shouldn't I just hire a full-time designer?",
   "Hiring a senior in-house designer means salary, tools, onboarding, and downtime. Hongix gives you that same strategic eye on demand, so you only pay for the design support you actually need."],
  ["What is the free design teardown?",
   "Share your website or product and Gitta records a short video (5 to 10 minutes) on the three things holding it back, and how to fix them. It usually arrives within five business days. Free, with no obligation. We do a limited number each month."],
  ["What exactly is the 1-Week Pilot?",
   "One design request (a landing page, a product flow, or a pitch deck), scoped in a kickoff call and delivered within a week. First draft in 48 hours on average, revisions within the week, Figma file and Loom walkthrough included. One pilot per company. If you continue as a Partner, the full $499 is credited to your first month. If not, you keep everything we made."],
  ["How does the queue work, and how fast will I get designs?",
   "You queue as much as you like, and we work one active request at a time so every deliverable gets senior focus. Requests are delivered in 48 hours on average. Larger builds like a full website are split into milestones, so you keep getting new work every 48 hours or so."],
  ["Do you take small one-off projects?",
   <>Yes. Most single requests fit the 1-Week Pilot. For anything smaller, email <a href="mailto:hello@hongix.com" style={{ color: 'var(--ink)', fontWeight: 600 }}>hello@hongix.com</a> with a short brief and you'll get a quote, no call needed. If you'd rather talk it through, book a call.</>],
  ["Do you charge hourly?",
   "No. Flat monthly rate, or a flat pilot fee. No timesheets."],
  ["How exactly does the pause feature work?",
   "Subscriptions run on a 31-day cycle. If you use 20 days and don't need more work that month, you can pause. The remaining 11 days are banked for up to 90 days. Give us five business days' notice when you're ready to restart."],
  ["Are there any creative services you do not cover?",
   "To keep speed and quality high, Hongix stays focused on core design. That means no 3D modeling, heavy document typesetting, complex custom app architecture, or non-design work like copywriting, standalone business strategy, and SEO research."],
  ["Is website development included?",
   "Yes, for most sites. Gitta designs and builds marketing sites and landing pages in Framer or Webflow as part of your plan. What decides extra cost is complexity, not the platform: custom code or plugins, third-party integrations, site migrations, e-commerce or complex CMS architecture are scoped separately. You get a fixed quote before any work starts, so there are never surprise charges."],
  ["Do you offer refunds?",
   "Yes, once. If you start directly on a Partner plan and the first week isn't the right fit, tell us within 7 days and we'll refund 75% of your first month. You keep everything delivered that week. If you started with a 1-Week Pilot, the pilot was your trial week, so this refund doesn't apply, and the pilot fee is still credited to your first month."],
  ["What is the founding rate?",
   "Our first two partners pay $1,999 a month instead of $2,999, held for six months from their start date. In return, we ask to publish a short case study of our work together. The six months run on the calendar, so pausing doesn't extend them, and the rate ends if you cancel. After that, the standard rate applies, or we agree a custom plan."],
];

function Faq({ refEl }) {
  const [open, setOpen] = React.useState(0);
  /* FaqItem measures its answer's height from a ref during render, so the item that
     starts open measures 0 on the first pass. Re-render once mounted, after fonts load,
     and on resize so the open answer always shows at its real height. */
  const [, remeasure] = React.useState(0);
  React.useEffect(() => {
    let alive = true, raf = 0;
    const bump = () => { if (alive) remeasure((n) => n + 1); };
    const onResize = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(bump); };
    bump();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bump);
    window.addEventListener('resize', onResize);
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return (
    <section id="faq" ref={refEl} className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container" style={{ maxWidth: 820 }}>
        <SH4 align="center" eyebrow="FAQ" title={<>Questions, <span className="hx-serif">answered</span>.</>} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map(([q, a], i) => (
            <FaqItem key={i} question={q} open={open === i} onToggle={(n) => setOpen(n ? i : -1)}>{a}</FaqItem>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Real cal.com inline embed — replaces the earlier mocked calendar.
   Books the 15-minute discovery call at cal.com/hongix-design-labs/15min. */
function CalEmbed() {
  React.useEffect(() => {
    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal; let ar = arguments;
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
          else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    window.Cal("init", "discovery", { origin: "https://cal.com" });
    window.Cal.ns.discovery("inline", {
      elementOrSelector: "#hx-cal",
      config: { layout: "month_view" },
      calLink: "hongix-design-labs/15min",
    });
    window.Cal.ns.discovery("ui", {
      cssVarsPerTheme: { light: { "cal-brand": "#FFC02E" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  return (
    <div className="hx-book-embed" style={{ background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: 10 }}>
      {/* Capped height + internal scroll so the long slot list doesn't stretch the page.
          Shows the month calendar and the first times; the rest scrolls inside the card. */}
      <div id="hx-cal" style={{ width: '100%', height: 'min(620px, 82vh)', overflowY: 'auto', overflowX: 'hidden', borderRadius: 'var(--radius-lg)', background: 'var(--paper)', WebkitOverflowScrolling: 'touch' }} />
    </div>
  );
}

function BookCall({ refEl, onNav }) {
  return (
    <section id="call" ref={refEl} className="hx-section">
      <div className="hx-container">
        <div className="hx-book-grid hx-book-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'center', background: 'var(--grad-sunrise)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', padding: 'var(--space-8)' }}>
          <div>
            <Badge4 tone="ink" dot>15-minute discovery call</Badge4>
            <h2 style={{ fontSize: 'var(--text-3xl)', margin: '16px 0 0', textWrap: 'balance', maxWidth: '20ch' }}>Not sure where to start? <span className="hx-serif">Let's talk.</span></h2>
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', maxWidth: '40ch', margin: '14px 0 0' }}>
              Pick a time that works for you and book a quick call with Gitta to see if Hongix is the right fit. No pressure, no pitch, just a real conversation about your design needs.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '22px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Walk through your current goals', 'See how the queue would work for you', 'Get a clear next step'].map((t, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15.5, fontWeight: 600 }}>
                  <span style={{ width: 24, height: 24, flex: 'none', background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}><i className="ph-bold ph-check" /></span>{t}
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '20px 0 0' }}>
              Prefer not to talk yet?{' '}
              <a href="#teardown" onClick={(e) => { e.preventDefault(); onNav && onNav('teardown'); }} style={{ color: 'var(--ink)', fontWeight: 700, borderBottom: '2px solid var(--paper)', textDecoration: 'none' }}>Get a free teardown instead →</a>
            </p>
          </div>
          <CalEmbed />
        </div>
      </div>
    </section>
  );
}

/* Footer nav labels → in-page section ids / actions */
const FOOT_NAV = {
  'Work': 'work',
  'How it works': 'how',
  'Pricing': 'pricing',
  'FAQ': 'faq',
  'Book a call': 'call',
  'Apply': 'waitlist',
  'About': 'about',
};

/* Footer labels → external URLs (open in a new tab) */
const FOOT_EXTERNAL = {
  'Instagram': 'https://www.instagram.com/sparkinordinary/',
  'LinkedIn': 'https://www.linkedin.com/in/gittaputri/',
};

function Footer({ onNav }) {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--cream)', borderTop: 'var(--bw) solid var(--line)' }}>
      <div className="hx-container" style={{ padding: 'var(--space-9) var(--gutter) var(--space-6)' }}>
        <div className="hx-foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 'var(--space-7)', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center' }}>
              <img src="/assets/hongix-logo-light.svg" alt="Hongix Design Labs" style={{ height: 40, width: 'auto', display: 'block' }} />
            </div>
            <p style={{ color: 'rgba(255,246,226,.7)', maxWidth: '34ch', marginTop: 14 }}>
              Your design support to launch, scale, and stand out, in one subscription.
            </p>
            <div style={{ marginTop: 20 }}>
              <Btn4 variant="primary" iconRight="ph-arrow-right" onClick={() => onNav('teardown')}>Get a free teardown</Btn4>
            </div>
          </div>
          <FootCol title="Hongix" links={['Work', 'About', 'How it works', 'Pricing', 'FAQ', 'Blog']} onNav={onNav} />
          <FootCol title="Connect" links={['Book a call', 'Apply', 'hello@hongix.com', 'Instagram', 'LinkedIn']} onNav={onNav} />
        </div>
        <div style={{ borderTop: '1px solid rgba(255,246,226,.16)', marginTop: 'var(--space-7)', paddingTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13, color: 'rgba(255,246,226,.6)', fontFamily: 'var(--font-mono)' }}>
          <span>© 2026 HONGIX DESIGN LABS</span>
          <span style={{ display: 'flex', gap: 20 }}>
            <a href="#" style={{ color: 'inherit' }}>Terms &amp; conditions</a>
            <a href="#" style={{ color: 'inherit' }}>Privacy policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, links, onNav }) {
  const handle = (e, l) => {
    if (l === 'Blog' || l.includes('@') || FOOT_EXTERNAL[l]) return; // Blog/external = real link; mailto = native
    if (FOOT_NAV[l]) { e.preventDefault(); onNav(FOOT_NAV[l]); }
  };
  const hrefFor = (l) => (l === 'Blog' ? '/blog/' : l.includes('@') ? `mailto:${l}` : FOOT_EXTERNAL[l] || (FOOT_NAV[l] ? `#${FOOT_NAV[l]}` : '#'));
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,246,226,.55)', marginBottom: 14 }}>{title}</div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map((l, i) => <li key={i}><a href={hrefFor(l)} onClick={(e) => handle(e, l)} {...(FOOT_EXTERNAL[l] ? { target: '_blank', rel: 'noopener noreferrer' } : {})} style={{ color: 'var(--cream)', textDecoration: 'none', fontSize: 15 }}>{l}</a></li>)}
      </ul>
    </div>
  );
}

Object.assign(window, { Pricing, Faq, BookCall, Footer });
