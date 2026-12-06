/* Product-design showcase — the body of the /work page.
   Rendered by main.jsx inside the shared Header/Footer (same as the landing),
   so the top menu + footer are identical to the rest of the site. */
const { Button: BtnW } = window.HongixDesignSystem_ffb926;

const WORK_APPS = [
  {
    img: '/assets/work/logbill.png',
    alt: 'Logbill: track your time, it becomes your invoice and your tax set-aside.',
    eyebrow: 'Freelance finance · Web app',
    title: 'Logbill',
    think: 'Privacy-first by design: data stays on the device, no account needed. The real work was making tax feel calm, so a freelancer always knows what money is truly theirs.',
    chips: ['Free', 'Local-first', 'No sign-up', 'Designed by Hongix'],
    href: 'https://logbill.app', host: 'logbill.app',
  },
  {
    img: '/assets/work/reamly.png',
    alt: 'Reamly: get your files done. Free and private browser tools.',
    eyebrow: 'File utilities · Web app',
    title: 'Reamly',
    think: 'One promise repeated everywhere: nothing is uploaded. The design job was making 41 separate tools feel like one trustworthy product, not a menu of scripts.',
    chips: ['Free', '41 tools', 'Client-side', 'Designed by Hongix'],
    href: 'https://reamly.org', host: 'reamly.org',
  },
];


/* ---- Chapters: one project = one story beat. Full stories live on the blog. ---- */
const CASE_IMG = '/assets/work/cases/';
const WORK_CHAPTERS = [
  {
    n: '01', track: 'Growth', tone: 'var(--coral-400)',
    client: 'Swedish Door Co.', sector: 'Home renovation · Canada', year: '2026',
    img: CASE_IMG + 'sd-cover.jpg',
    headline: 'Turning finished kitchens into stories homeowners could see themselves in.',
    problem: 'Great product, strong presence, but the ads only showed cabinets. Homeowners worried about cost never saw why people chose it.',
    move: 'We rebuilt the campaign around real customer stories: short story-led ads into a focused landing page with no distractions and one clear next step.',
    facts: [['5.4%', 'click-through, best story ad'], ['4,327', 'link clicks, best story ad'], ['10', 'campaign videos, 9 customer stories']],
    story: '/blog/swedish-door-storytelling-campaign/',
  },
  {
    n: '02', track: 'Growth', tone: 'var(--mint-500)',
    client: 'CAF-FCA Alberta', sector: 'Skilled trades · Canada · via U7 Solutions',
    img: CASE_IMG + 'caf-cover.jpg',
    headline: 'Campaigns that speak to the reader, not the product.',
    problem: 'Three campaigns for two audiences, and a first draft that led with a platform nobody knew yet, so people had no reason to care or click.',
    move: 'Audience-first ads and landing pages: clearly for Alberta, built around each reader\'s problem, in plain language, on brand across all three campaigns.',
    facts: [['3', 'campaigns for tradespeople & employers'], ['Ahead', 'of schedule, launch-ready'], ['2', 'audiences, one visual identity']],
    story: '/blog/caf-fca-alberta-skillscheck-campaign/',
  },
  {
    n: '03', track: 'Launch', tone: 'var(--lilac-400)',
    client: "St. Patrick's Home of Ottawa", sector: 'Long-term care · Canada · via U7 Solutions',
    img: CASE_IMG + 'stp-cover.jpg',
    headline: "A care home website that answers families' questions first.",
    problem: 'A 14-year-old site with low contrast, twelve top-level menu items and key information buried several clicks deep.',
    move: 'A warmer, accessible look, navigation agreed with staff through a card sort, and care, admissions and contact details brought to the front.',
    facts: [['50%', 'fewer main menu items'], ['12 → 6', 'top-level menu'], ['Card sort', 'navigation agreed with staff']],
    story: '/blog/st-patricks-home-website/',
  },
  {
    n: '04', track: 'Launch', tone: 'var(--yellow-500)',
    client: 'Honey Badger Labs', sector: 'Growth agency · Concept, then ongoing client', year: '2025',
    img: CASE_IMG + 'hbl-cover.jpg',
    headline: 'A homepage that earns trust before it asks for a call.',
    problem: 'The homepage did not reflect a confident, data-led agency, and the path from first impression to contact was unclear.',
    move: 'In one week: a sharper headline, social proof up front, calm breathable sections and easy-to-compare pricing leading to one confident invitation.',
    facts: [['1 week', 'trial & an ongoing client'], ['6 steps', 'from headline to contact'], ['New', 'visual identity']],
    story: '/blog/honey-badger-labs-homepage/',
  },
  {
    n: '05', track: 'Product', tone: 'var(--sky-400)',
    client: 'beepDelivery', sector: 'Food delivery · Tokyo · In-house at beepnow Systems', year: '2021',
    img: CASE_IMG + 'bd-cover.jpg',
    headline: 'Making the busiest hour of a restaurant feel calm.',
    problem: 'Shipped fast to hit the market, the phone order flow scattered key details across tabs, so staff made errors and new hires needed long training.',
    move: 'One streamlined flow: clearer categories, payment built in, and a confirmation step that catches mistakes before an order goes out.',
    facts: [['3 tabs', 'instead of scattered screens'], ['Built-in', 'error check before sending'], ['Less', 'training for new staff']],
    story: '/blog/beepdelivery-phone-orders/',
  },
];

function WorkChapter({ c, flip }) {
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase' };
  return (
    <article className={'hx-chapter' + (flip ? ' is-flip' : '')}>
      <div className="hx-chapter-media">
        <img src={c.img} alt={c.client + ' project cover'} loading="lazy" />
      </div>
      <div className="hx-chapter-body">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.6rem', lineHeight: 1, color: c.tone, letterSpacing: '-.04em' }}>{c.n}</span>
          <span style={{ ...mono, color: 'var(--ink-faint)' }}>{[c.track, c.sector, c.year].filter(Boolean).join(' · ')}</span>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', marginTop: 18 }}>{c.client}</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.025em', lineHeight: 1.15, fontSize: 'clamp(1.45rem, 1rem + 1.6vw, 2rem)', margin: '6px 0 0', textWrap: 'balance' }}>{c.headline}</h2>
        <div style={{ display: 'grid', gap: 14, marginTop: 22 }}>
          <p style={{ margin: 0, fontSize: '.98rem', lineHeight: 1.6, color: 'var(--ink-soft)' }}><span style={{ ...mono, color: 'var(--ink)', marginRight: 8 }}>The problem</span>{c.problem}</p>
          <p style={{ margin: 0, fontSize: '.98rem', lineHeight: 1.6, color: 'var(--ink-soft)' }}><span style={{ ...mono, color: 'var(--ink)', marginRight: 8 }}>Our move</span>{c.move}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 24 }}>
          {c.facts.map(([v, l]) => (
            <div key={l} style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '14px 12px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-.02em' }}>{v}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-faint)', marginTop: 3, lineHeight: 1.35 }}>{l}</div>
            </div>
          ))}
        </div>
        <a href={c.story} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 24, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.98rem', color: 'var(--ink)', textDecoration: 'none' }}>
          <span style={{ borderBottom: '2px solid ' + c.tone, paddingBottom: 2 }}>Read the full story</span> <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

function WorkCard({ app }) {
  return (
    <article style={{ background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-sm)' }}>
      <img src={app.img} alt={app.alt} loading="lazy" style={{ width: '100%', aspectRatio: '1200 / 631', objectFit: 'cover', display: 'block', borderBottom: '1px solid var(--line)', background: 'var(--cream-deep)' }} />
      <div style={{ padding: '26px 26px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.13em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#2f9469', verticalAlign: 'middle' }}><span className="hx-livedot" /> Live</span> · {app.eyebrow}
        </span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.03em', fontSize: '1.7rem', margin: '9px 0 0' }}>{app.title}</h3>
        <p style={{ fontSize: '.985rem', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '12px 0 0' }}>{app.think}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '18px 0 0' }}>
          {app.chips.map((c, i) => {
            const by = i === app.chips.length - 1;
            return <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '5px 11px', borderRadius: 999, border: '1px solid var(--line)', background: by ? 'var(--ink)' : 'var(--cream)', color: by ? 'var(--cream)' : 'var(--ink-soft)' }}>{c}</span>;
          })}
        </div>
        <a href={app.href} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 'auto', paddingTop: 22, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.98rem', color: 'var(--ink)', textDecoration: 'none', alignSelf: 'flex-start' }}>
          <span style={{ borderBottom: '2px solid var(--yellow-400)', paddingBottom: 2 }}>Try {app.host}</span> <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function WorkShowcase({ onNav }) {
  // Set the page's own head metadata (captured by the prerender snapshot).
  React.useEffect(() => {
    const title = 'Selected work · Case studies | Hongix Design Labs';
    const desc = 'Selected product, launch and growth work led by Hongix founder Gitta: Swedish Door, CAF-FCA Alberta, St. Patrick\'s Home of Ottawa, Honey Badger Labs and beepDelivery, plus Logbill and Reamly.';
    document.title = title;
    const upd = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el) el.setAttribute(attr, val); };
    upd('meta[name="description"]', 'content', desc);
    upd('link[rel="canonical"]', 'href', 'https://hongix.com/work/');
    upd('meta[property="og:url"]', 'content', 'https://hongix.com/work/');
    upd('meta[property="og:title"]', 'content', title);
    upd('meta[property="og:description"]', 'content', desc);
    upd('meta[name="twitter:title"]', 'content', title);
  }, []);

  return (
    <section id="top" className="hx-section" style={{ paddingTop: 40 }}>
      <div className="hx-container">
        <a href="/#work" onClick={(e) => { e.preventDefault(); onNav('work'); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--ink-soft)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, marginBottom: 26 }}>
          <span aria-hidden="true">←</span> Back
        </a>

        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--coral-500)' }}>Selected work</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, fontSize: 'clamp(1.9rem, 1.1rem + 3vw, 2.9rem)', margin: '14px 0 0', textWrap: 'balance' }}>
          Work that moved <span className="hx-serif">the business forward.</span>
        </h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', margin: '18px 0 0', maxWidth: '44rem' }}>
          Selected projects led by Gitta, Hongix's founder, across product, launch and growth for teams in Japan, the US and Canada. Each one starts with a business problem, not a deliverable.
        </p>
        <a href="https://www.figma.com/proto/7Rn1FZK5whghhOnShJGn7A/Gitta-s-workspace?node-id=1318-853&viewport=-591%2C-196%2C0.07&t=mF2lSkMwVZlL5euj-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1" target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 18, fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'none' }}>
          <span style={{ borderBottom: '2px solid var(--yellow-400)', paddingBottom: 2 }}>View the website design portfolio (Figma)</span> <span aria-hidden="true">↗</span>
        </a>

        <div style={{ marginTop: 'var(--space-8)', display: 'flex', flexDirection: 'column', gap: 'clamp(72px, 10vw, 128px)' }}>
          {WORK_CHAPTERS.map((c, i) => <WorkChapter key={c.n} c={c} flip={i % 2 === 1} />)}
        </div>

        <div style={{ marginTop: 'clamp(80px, 11vw, 140px)', borderTop: '1px solid var(--line)', paddingTop: 'var(--space-7)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>Also built by Hongix</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.02em', fontSize: 'var(--text-xl)', margin: '10px 0 0' }}>Our own products, live right now.</h2>
          <div className="hx-work-grid" style={{ marginTop: 'var(--space-6)' }}>
            {WORK_APPS.map((app, i) => <WorkCard key={i} app={app} />)}
          </div>
        </div>

        <div style={{ marginTop: 'var(--space-8)', background: 'var(--grad-sunrise)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', padding: 'var(--space-8)', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-2xl)', letterSpacing: '-.02em', margin: 0, textWrap: 'balance' }}>Curious what I'd change on yours?</h2>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', margin: '12px auto 0', maxWidth: '46ch' }}>
            Send your website or product and get a free 5–10 minute video teardown: the three things holding it back, and how to fix them.
          </p>
          <div style={{ marginTop: 22, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <BtnW variant="primary" size="lg" iconRight="ph-arrow-right" onClick={() => onNav('teardown')}>Get a free teardown</BtnW>
            <BtnW variant="ghost" size="lg" iconLeft="ph-phone-call" onClick={() => onNav('call')}>Book a call</BtnW>
          </div>
        </div>
      </div>
    </section>
  );
}

window.WorkShowcase = WorkShowcase;
// Shared with the homepage's Selected work section (src/sections/Home.jsx).
window.WORK_CHAPTERS = WORK_CHAPTERS;
window.WORK_APPS = WORK_APPS;
