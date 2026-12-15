import { TURNSTILE_SITE_KEY } from '../config.js';
import { loadTurnstile } from '../waitlist.jsx';

/* Hongix Local — /grande-prairie landing page (PREVIEW, from the "Hongix Local landing page spec" v1.1).
   Reuses the homepage's design-system components, tokens and section classes so it reads
   as the same brand. Own header (anchor nav) and footer; the contact form is a preview only. */
const { Button: BtnL, Badge: BadgeL, FaqItem: FaqItemL, Input: InputL, Textarea: TextareaL } = window.HongixDesignSystem_ffb926;
const SHL = window.SectionHead;

// One-Page Website ($399): on by default (2026-12-14, to review with Gitta live). Build with VITE_LOCAL_ONE_PAGE=0 to hide it again.
const L_ONE_PAGE = import.meta.env.VITE_LOCAL_ONE_PAGE !== '0';
const L_NO_CONTRACT = L_ONE_PAGE ? 'No long-term contracts' : 'No mandatory maintenance contracts';
const L_MONO = { fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-soft)' };
const L_WAS = { color: 'var(--ink-soft)', textDecorationLine: 'line-through', textDecorationColor: 'var(--coral-500)', textDecorationThickness: 3 };
const CHECK = <span className="hx-price__check"><i className="ph-bold ph-check" aria-hidden="true" /></span>;

function lGo(id, service) {
  if (service) window.dispatchEvent(new CustomEvent('hx-local-service', { detail: service }));
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 80, behavior: 'smooth' });
  if (service) {
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => document.querySelector('#contact input[autocomplete="name"]')?.focus({ preventScroll: true }), calm ? 0 : 650);
  }
}

/* Small "?" next to a line that raises a question: opens that FAQ item and scrolls to it. */
const L_Q_FREE = 'Is the website really free?';
const L_Q_PLAN = 'Do I have to sign up for a maintenance plan?';
const L_Q_SOCIAL = 'Do you manage our social media or ads?';
const L_TIP = { 'Plus Website Care at $79/month, required for the first 3 months.': L_Q_PLAN, 'Campaign ideas built from your report': L_Q_SOCIAL };
function FaqTip({ q }) {
  if (!q) return null;
  return (
    <button type="button" className="hx-faq-tip" aria-label={'Read the answer: ' + q} title={q}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.dispatchEvent(new CustomEvent('hx-local-faq', { detail: q })); }}>
      <i className="ph-bold ph-question" aria-hidden="true" />
    </button>
  );
}

function LocalHeader() {
  const [menu, setMenu] = React.useState(false);
  const go = (id) => (e) => { e.preventDefault(); setMenu(false); lGo(id); };
  const links = [['work', 'Our Work'], ['pricing', 'Pricing'], ['faq', 'FAQ'], ['services', 'Services']];
  return (
    <header className="hx-hdr" style={{ position: 'sticky', top: 0, zIndex: 50, padding: '18px 24px' }}>
      <div className="hx-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '10px 14px 10px 18px', background: 'rgba(255,251,241,.82)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-pill)', boxShadow: 'var(--shadow-md)' }}>
          <a href="#top" onClick={go('top')} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginLeft: 10 }}>
            <img src="/assets/hongix-logo.svg" alt="Hongix" style={{ height: 34, width: 'auto', display: 'block' }} />
            <span className="hx-local-tag" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--ink)', background: 'var(--coral-400)', padding: '4px 10px 5px', borderRadius: 'var(--radius-sm)', transform: 'rotate(-3deg)', display: 'inline-block' }}>Local</span>
          </a>
          <nav style={{ display: 'flex', gap: 4, marginLeft: 8 }} className="hx-hide-md">
            {links.map(([id, l]) => (
              <a key={id} href={'#' + id} onClick={go(id)} className="hx-navpill" style={{ padding: '8px 14px', borderRadius: 999, color: 'var(--ink)', textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>{l}</a>
            ))}
          </nav>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
            <BtnL className="hx-hdr-cta" variant="primary" size="sm" iconRight="ph-arrow-right" onClick={() => lGo('contact')}>Get in touch</BtnL>
            <button type="button" className="hx-show-md" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}
              style={{ width: 38, height: 38, borderRadius: 999, border: '1px solid var(--line)', background: 'var(--paper)', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--ink)', fontSize: 18 }}>
              <i className={`ph-bold ${menu ? 'ph-x' : 'ph-list'}`} />
            </button>
          </div>
        </div>
        {menu && (
          <nav className="hx-show-md" style={{ marginTop: 8, flexDirection: 'column', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: 8 }}>
            {links.concat([['contact', 'Get in touch']]).map(([id, l]) => (
              <a key={id} href={'#' + id} onClick={go(id)} style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600 }}>{l}</a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/* Hero visual: the Founding Client Program offer on the sunrise gradient
   (replaced the project fan and the separate Founding section, 2026-12-14). */
function HeroOffer() {
  return (
    <div id="founding" style={{ background: 'var(--grad-sunrise)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-lg)', padding: 'clamp(14px, 2.4vw, 24px)', scrollMarginTop: 96 }}>
      <div className="hx-price" style={{ background: 'var(--paper)' }}>
        <div>
          <BadgeL tone="ink" dot>Founding Client Program · 5 businesses</BadgeL>
          <h2 style={{ fontSize: 'clamp(1.7rem, 1.2rem + 1.3vw, 2.2rem)', margin: '14px 0 0', lineHeight: 1.1 }}>Your new website. On us.</h2>
        </div>
        <div className="hx-price__amount">
          <span className="hx-price__was" aria-label="Regular price $799" style={L_WAS}>$799</span>
          <span className="hx-price__now">$0</span>
          <span className="hx-price__per">website design and development fee</span>
        </div>
        <hr className="hx-price__hr" />
        <ul className="hx-price__list">
          {['Up to 5 custom-designed pages', 'Mobile-friendly design', 'Website ownership transfer', 'Optional ongoing support', 'No required maintenance plan'].map((t) => <li key={t} style={{ fontSize: 17 }}>{CHECK}{t}</li>)}
        </ul>
        <p style={{ fontSize: 14, color: '#731500', margin: 0, lineHeight: 1.5 }}>Portfolio usage permission required. Limited to 5 selected businesses and an agreed project scope. Hosting, domain and third-party costs are separate.<FaqTip q={L_Q_FREE} /></p>
      </div>
    </div>
  );
}

function LocalHero() {
  return (
    <section id="top" style={{ position: 'relative', paddingTop: 'var(--space-7)', paddingBottom: 'var(--space-9)', overflow: 'hidden' }}>
      <div className="hx-container">
        <div className="hx-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 'var(--space-8)', alignItems: 'center' }}>
          <div>
            <div style={{ marginBottom: 18 }}><BadgeL tone="coral" dot>Independent design studio in Grande Prairie, AB</BadgeL></div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 1.5rem + 3.4vw, 4rem)', margin: 0, lineHeight: 1.04, maxWidth: 582 }}>Big design for local businesses.</h1>
            <p style={{ fontSize: 'var(--text-lg, 1.2rem)', lineHeight: 1.5, color: 'var(--ink-soft)', margin: '22px 0 0', maxWidth: '44ch' }}>
              Beautiful websites, stronger brands, and ongoing creative support for businesses right here in Grande Prairie.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32 }}>
              <BtnL variant="primary" size="lg" iconRight="ph-arrow-right" onClick={() => lGo('contact', 'Founding Client Program')}>Apply for the Founding Client Program</BtnL>
              <BtnL variant="ghost" size="lg" onClick={() => lGo('work')}>See Our Work</BtnL>
            </div>
            <p style={{ ...L_MONO, fontSize: 12.5, letterSpacing: '.04em', textTransform: 'none', margin: '22px 0 0' }}>{L_NO_CONTRACT}. Your website, your choice.<FaqTip q={L_Q_PLAN} /></p>
          </div>
          <HeroOffer />
        </div>
      </div>
    </section>
  );
}

const L_SERVICES = [
  ['ph-browser', 'var(--sky-300)', 'Website Design', 'Modern, responsive websites designed around your business and customers.'],
  ['ph-palette', 'var(--coral-300)', 'Brand Identity', 'Distinctive visual identities that help your business stand out. Quoted per project.'],
  ['ph-megaphone', 'var(--yellow-300)', 'Marketing Design', 'Social media graphics, promotional materials, menus, brochures and ad creatives.'],
  ['ph-wrench', 'var(--mint-300)', 'Website Management', 'Reliable, optional support to keep your website up to date.'],
];

function LocalServices() {
  return (
    <section id="services" className="hx-section">
      <div className="hx-container">
        <SHL align="center" size="xl" titleMaxw="none" title="Everything your business needs to look its best." sub="Websites, branding and marketing design from one local studio. Tell us what you need, and we'll take it from there." maxw="52ch" />
        <div className="hx-why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-5)' }}>
          {L_SERVICES.map(([ic, tone, t, d]) => (
            <div key={t} className="hx-card hx-card--pad-lg hx-card--hover" style={{ background: 'var(--paper)' }}>
              <span style={{ width: 48, height: 48, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: tone, border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xs)', fontSize: 24 }}><i className={`ph-bold ${ic}`} /></span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: '-.02em', margin: '18px 0 8px' }}>{t}</h3>
              <p style={{ fontSize: 17, lineHeight: 1.5, color: 'var(--ink-soft)', margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Tags per the spec: Client work · Agency work · Concept. CAF-FCA and St. Patrick's were via U7 Solutions. */
const L_WORK = [
  { img: '/assets/work/cases/sd-cover.jpg', client: 'Swedish Door Co.', tag: 'Client work', tone: 'var(--coral-400)', what: 'Story-led ad campaign and landing page for a home renovation brand.', href: '/blog/swedish-door-storytelling-campaign/' },
  { img: '/assets/work/cases/stp-cover.jpg', client: "St. Patrick's Home of Ottawa", tag: 'Agency work', tone: 'var(--lilac-400)', what: 'A care home website that answers families’ questions first.', href: '/blog/st-patricks-home-website/' },
  { img: '/assets/work/cases/hbl-cover.jpg', client: 'Honey Badger Labs', tag: 'Client work', tone: 'var(--yellow-500)', what: 'Homepage redesign for a growth agency.', href: '/blog/honey-badger-labs-homepage/' },
];

function LocalWork() {
  return (
    <section id="work" className="hx-section">
      <div className="hx-container">
        <SHL align="center" size="xl" titleMaxw="none" title="Good design. Real impact." />
        <div className="hx-case-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
          {L_WORK.map((c) => (
            <a key={c.client} href={c.href} className="hx-case-card" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <img src={c.img} alt={c.client + ' project'} loading="lazy" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block', borderBottom: '1px solid var(--line)' }} />
              <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <span className="hx-ww__kind" style={{ alignSelf: 'flex-start', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', padding: '4px 9px', borderRadius: 999, border: '1px solid var(--line)', background: 'var(--cream)' }}>{c.tag}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, lineHeight: 1.2, letterSpacing: '-.02em', margin: 0 }}>{c.client}</h3>
                <p style={{ fontSize: 16, color: 'var(--ink-soft)', margin: 0 }}>{c.what}</p>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginTop: 'auto', paddingTop: 8 }}>
                  <span style={{ borderBottom: '2px solid ' + c.tone, paddingBottom: 2 }}>Read the story</span> <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const L_STEPS = [
  ['ph-chats-circle', 'var(--sky-300)', 'Discover', 'We learn about your business, customers and goals.'],
  ['ph-pencil-ruler', 'var(--coral-300)', 'Design', 'We create a personalized website concept.'],
  ['ph-rocket-launch', 'var(--yellow-300)', 'Build', 'We develop and launch your approved website.'],
  ['ph-plant', 'var(--mint-300)', 'Grow', 'Manage your website yourself, or let us take care of it.'],
];

function LocalSteps() {
  return (
    <section id="how" className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <SHL align="center" size="xl" titleMaxw="none" title="From idea to live website." />
        <div className="hx-why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-5)' }}>
          {L_STEPS.map(([ic, tone, t, d], i) => (
            <div key={t} className="hx-card hx-card--pad-lg" style={{ background: 'var(--paper)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={L_MONO}>0{i + 1}</span>
                <span style={{ width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: tone, border: 'var(--bw) solid var(--line)', borderRadius: 999, fontSize: 20 }}><i className={`ph-bold ${ic}`} /></span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-.02em', margin: '18px 0 8px' }}>{t}</h3>
              <p style={{ fontSize: 17, lineHeight: 1.5, color: 'var(--ink-soft)', margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const L_PLANS = [
  { name: 'Website Care', price: '$79', tag: 'Keep your website running.', items: ['Uptime monitoring', 'Contact form and link checks', 'Basic tech support and domain help', 'Up to 30 minutes of content updates a month', 'Reply within 3 business days'] },
  { name: 'Website Core', price: '$149', tag: 'See what’s working.', items: ['Everything in Care', 'Monthly one-page report: visits, calls, bookings and forms', '1–2 suggested improvements a month', 'Quarterly trend review and basic SEO checks', 'Up to 1 hour of updates a month, including seasonal banners', 'Google Business Profile updates', 'Reply within 2 business days'] },
  { name: 'Website Plus', price: '$499', tag: 'Act on what’s working.', items: ['Everything in Core', 'Deeper monthly review and creative plan', 'Campaign ideas built from your report', 'Up to 5 hours of design and website work a month', 'Social, promo and ad graphics, menus, price lists, posters and brochures', 'Reply within 1 business day'] },
];
const L_BUILDS = [
  { name: 'Essential Website', price: '$0', was: '$799', offer: 'Founding offer · first 5 businesses', feature: true, tag: 'For small local businesses.', items: ['Up to 5 pages', 'A page for each main service, so you show up in more Google searches', 'Custom design', 'Mobile layout', 'Basic SEO', 'Contact form', 'Analytics and inquiry tracking', 'First month of Website Core free', 'Ownership transfer'] },
  { name: 'Professional Website', price: 'From $1,499', tag: 'For established and growing businesses.', items: ['6 to 10 pages', 'Advanced custom design', 'CMS and service pages', 'Basic local SEO setup', 'Booking tool connection', 'Analytics and inquiry tracking', 'First month of Website Core free', 'Ownership transfer'] },
  { name: 'Custom Website', price: 'From $2,999', tag: 'For businesses with advanced needs.', items: ['Fully custom UI and UX', 'Complex CMS', 'Advanced interactions', 'Custom features and outside service connections', 'Room to grow', 'Quoted per project'] },
];
const L_ONE = { name: 'One-Page Website', price: '$399', tag: 'For new and small businesses.', note: 'Plus Website Care at $79/month, required for the first 3 months.', items: ['One page: a hero plus up to 6 sections', 'Custom design on proven layouts', 'Mobile layout', 'Contact form and Google Maps', 'Basic SEO, analytics and inquiry tracking', 'Handover after 3 months', 'Upgrade to Essential within 6 months and the $399 is credited'] };
const L_BUILD_CARDS = L_ONE_PAGE ? [L_ONE, ...L_BUILDS.filter((b) => b.name !== 'Custom Website')] : L_BUILDS;
const L_NOTES = [
  'Build prices are starting points. Each quote depends on the agreed scope.',
  'You pay for and own your hosting and domain.',
  'Extra editor seats and paid third-party services, such as fonts, stock images, booking tools, plugins and ad spend, are separate.',
  'Taxes are extra. Unused time doesn’t carry over to the next month.',
  'Work beyond your monthly time is quoted first, then billed in 15-minute blocks at $90 an hour.',
  'Reply times aren’t completion times. Larger projects and work beyond Website Plus are quoted separately.',
];

function PlanCard({ p, per }) {
  return (
    <div className={'hx-price' + (p.feature ? ' hx-price--feature' : '')}>
      <div>
        <h3 className="hx-price__name">{p.name}</h3>
        <p className="hx-price__desc" style={{ fontSize: 18, minHeight: 54 }}>{p.tag}</p>
      </div>
      <div className="hx-price__amount">
        {p.was && <span className="hx-price__was" aria-label={'Regular price ' + p.was} style={L_WAS}>{p.was}</span>}
        <span className="hx-price__now">{p.price}</span>
        <span className="hx-price__per">{per}</span>
        {p.offer && (
          <div style={{ width: '100%', marginTop: 8 }}>
            <a href="#founding" onClick={(e) => { e.preventDefault(); lGo('founding'); }} style={{ display: 'inline-block', textDecoration: 'none' }}>
              <BadgeL tone="ink" dot style={{ letterSpacing: 0, fontSize: 11, paddingLeft: 9, paddingRight: 10, background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' }}>{p.offer}</BadgeL>
            </a>
          </div>
        )}
        {p.note && <span style={{ width: '100%', marginTop: 8, fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{p.note}<FaqTip q={L_TIP[p.note]} /></span>}
      </div>
      <hr className="hx-price__hr" />
      <ul className="hx-price__list">
        {p.items.map((f) => <li key={f} style={{ fontSize: 17 }}>{CHECK}<span>{f}<FaqTip q={L_TIP[f]} /></span></li>)}
      </ul>
      <BtnL variant={p.feature ? 'ink' : 'primary'} size="lg" full iconRight="ph-arrow-right" onClick={() => lGo('contact', p.name)}>Get Started</BtnL>
    </div>
  );
}

function GroupHead({ n, title, sub, badge }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap', margin: '0 0 var(--space-5)' }}>
      <span style={L_MONO}>{n}</span>
      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-.02em', margin: 0 }}>{title}</h3>
      <span style={{ fontSize: 17, color: 'var(--ink-soft)' }}>{sub}</span>
      {badge && (
        <a href="#founding" onClick={(e) => { e.preventDefault(); lGo('founding'); }} style={{ textDecoration: 'none', alignSelf: 'center' }}>
          <BadgeL tone="ink" dot>{badge} →</BadgeL>
        </a>
      )}
    </div>
  );
}

function LocalPricing() {
  return (
    <section id="pricing" className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <SHL align="center" size="xl" titleMaxw="none" title="Simple, transparent pricing." sub={'Professional design. Flexible support. ' + (L_ONE_PAGE ? 'No long-term contracts.' : 'No mandatory subscriptions.') + ' All prices are in CAD.'} maxw="52ch" />
        <GroupHead n="01" title="Website design" sub="One-time" />
        <div className="hx-price-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)', alignItems: 'stretch' }}>
          {L_BUILD_CARDS.map((p) => <PlanCard key={p.name} p={p} per="CAD · one-time" />)}
        </div>
        {L_ONE_PAGE && (
          <div className="hx-td-row" style={{ marginTop: 'var(--space-5)', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', padding: '24px 28px' }}>
            <div style={{ minWidth: 0 }}>
              <span style={L_MONO}>Custom Website · From $2,999</span>
              <p style={{ fontSize: 18, color: 'var(--ink-soft)', margin: '8px 0 0', maxWidth: '70ch' }}>Need something bigger? Fully custom UI and UX, complex CMS, advanced interactions and outside service connections, quoted per project.</p>
            </div>
            <div className="hx-td-row__cta"><BtnL variant="ghost" size="md" iconRight="ph-arrow-right" onClick={() => lGo('contact', 'Custom Website')}>Ask for a quote</BtnL></div>
          </div>
        )}
        <div style={{ height: 'var(--space-8)' }} />
        <GroupHead n="02" title="Ongoing support" sub="Optional monthly plans" />
        <div className="hx-price-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)', alignItems: 'stretch' }}>
          {L_PLANS.map((p) => <PlanCard key={p.name} p={p} per="CAD / month" />)}
        </div>
        <div className="hx-td-row" style={{ marginTop: 'var(--space-5)', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', padding: '24px 28px' }}>
          <div style={{ minWidth: 0 }}>
            <span style={L_MONO}>Self-managed option · No monthly Hongix fee</span>
            <p style={{ fontSize: 18, color: 'var(--ink-soft)', margin: '8px 0 0', maxWidth: '70ch' }}>Prefer to manage your own website? We'll hand the project over to you. You pay your hosting and domain providers directly, update your own content, and contact us whenever you need help.</p>
          </div>
          <div className="hx-td-row__cta"><BtnL variant="ghost" size="md" iconRight="ph-arrow-right" onClick={() => lGo('contact')}>Ask about it</BtnL></div>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-5) auto 0', maxWidth: 1000, textAlign: 'center', color: 'var(--ink-soft)', fontSize: 15, lineHeight: 1.6 }}>
          {L_NOTES.map((n) => <li key={n} style={{ textWrap: 'pretty' }}>{n}</li>)}
        </ul>
      </div>
    </section>
  );
}

const L_WHY = [
  ['ph-map-pin', 'Based in Grande Prairie'], ['ph-medal', 'Professional design expertise'], ['ph-handshake', 'Personal service'],
  ['ph-receipt', 'Clear pricing'], ['ph-sliders-horizontal', 'Flexible support'], ['ph-key', 'You own your website'], ['ph-lock-open', L_NO_CONTRACT],
];

function LocalWhy() {
  return (
    <section id="why" className="hx-section">
      <div className="hx-container" style={{ textAlign: 'center' }}>
        <SHL align="center" size="xl" titleMaxw="none" title="Local roots. Global design standards." sub="Trust, quality and long-term relationships, not low prices." maxw="48ch" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', maxWidth: 900, margin: '0 auto' }}>
          {L_WHY.map(([ic, l]) => (
            <span key={l} className="hx-tag" style={{ fontSize: 17, padding: '12px 18px' }}><i className={`ph-bold ${ic}`} aria-hidden="true" />{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const L_FAQS = [
  ['Is the website really free?', 'Yes. Selected founding clients get website design and development free of charge within an agreed scope. The only condition is permission to show the project in our portfolio and case studies. Hosting, domain and paid third-party services are separate.'],
  ['Why are you offering free websites?', 'We’re building our local portfolio and getting to know Grande Prairie businesses.'],
  ['What does a website cost outside the founding program?', L_ONE_PAGE ? 'Websites start at $399 for One-Page, $799 for Essential, $1,499 for Professional and $2,999 for Custom, depending on scope.' : 'Websites start at $799 for Essential, $1,499 for Professional and $2,999 for Custom, depending on scope.'],
  ['Do I have to sign up for a maintenance plan?', L_ONE_PAGE ? 'Only for the One-Page Website, which needs Website Care ($79/month) for the first 3 months. After that, and for every other website, plans are optional.' : 'No. Every plan is optional.'],
  ['Will I own my website?', 'Yes. We transfer the finished website project to you, subject to the platform’s and any third-party licence terms.'],
  ['Can I update the website myself?', 'Yes. You can edit your content without coding.'],
  ['Can I keep my existing domain?', 'Yes. We connect your existing domain to the new site.'],
  ['What if I need more updates than my plan includes?', 'We send a quote first. Extra time is billed in 15-minute blocks, or you can move to a bigger plan.'],
  ['What if I need other design work?', 'Ask for it per job, or choose a monthly plan.'],
  ['Do you manage our social media or ads?', 'Not directly. On Website Plus we plan campaign ideas from your report and design the graphics, ready to post or print. You post them and run any ads, and your report shows which ones brought visitors.'],
  ['Do you build more complex websites?', 'Yes. Larger sites, advanced features and custom integrations are quoted separately.'],
];

function LocalFaq() {
  const [open, setOpen] = React.useState(0);
  const [, remeasure] = React.useState(0);
  React.useEffect(() => {
    const bump = () => remeasure((n) => n + 1);
    bump();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bump);
    window.addEventListener('resize', bump);
    return () => window.removeEventListener('resize', bump);
  }, []);
  React.useEffect(() => {
    const on = (e) => {
      const i = L_FAQS.findIndex(([q]) => q === e.detail);
      if (i < 0) return;
      setOpen(i);
      setTimeout(() => lGo('lfaq-' + i), 380); // after the other item finishes collapsing
    };
    window.addEventListener('hx-local-faq', on);
    return () => window.removeEventListener('hx-local-faq', on);
  }, []);
  return (
    <section id="faq" className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container" style={{ maxWidth: 820 }}>
        <SHL align="center" size="xl" title="Questions, answered" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {L_FAQS.map(([q, a], i) => <div key={i} id={'lfaq-' + i}><FaqItemL question={q} open={open === i} onToggle={(n) => setOpen(n ? i : -1)}>{a}</FaqItemL></div>)}
        </div>
      </div>
    </section>
  );
}

/* The form asks two things: which website (or none, they already have one) and which monthly plan.
   One-Page needs Website Care for its first 3 months, so picking it selects Care and locks "None for now". */
const L_SITES = ['Founding Client Program', ...(L_ONE_PAGE ? ['One-Page Website'] : []), 'Essential Website', 'Professional Website', 'Custom Website', 'I already have a website'];
const L_SUPPORT = ['Website Care', 'Website Core', 'Website Plus', 'Not sure yet', 'None for now'];
const L_PAID_SUPPORT = ['Website Care', 'Website Core', 'Website Plus'];

const L_EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-z]{2,}$/i;
const L_FALLBACK = 'Something went wrong sending your message. Please email hello@hongix.com and we will get back to you.';

function LocalContact() {
  const [f, setF] = React.useState({ name: '', business: '', email: '', phone: '', website: '', message: '' });
  const [svc, setSvc] = React.useState('Founding Client Program');
  const [support, setSupport] = React.useState('Not sure yet');
  const [design, setDesign] = React.useState(false); // also wants branding or marketing design
  const pickSite = (o) => { setSvc(o); if (o === 'One-Page Website') setSupport((cur) => (L_PAID_SUPPORT.includes(cur) ? cur : 'Website Care')); };
  const supportLocked = (o) => svc === 'One-Page Website' && !L_PAID_SUPPORT.includes(o);
  const [applying, setApplying] = React.useState(false); // came from an "Apply" button
  const [trap, setTrap] = React.useState('');
  const [token, setToken] = React.useState('');
  const [status, setStatus] = React.useState('idle'); // idle | submitting | done | error
  const [error, setError] = React.useState('');
  const [touched, setTouched] = React.useState(false);
  const widgetRef = React.useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // CTAs elsewhere on the page preselect the service.
  React.useEffect(() => {
    const on = (e) => {
      if (L_SITES.includes(e.detail)) { pickSite(e.detail); setApplying(e.detail === 'Founding Client Program'); }
      else if (L_SUPPORT.includes(e.detail)) { setSupport(e.detail); setApplying(false); }
    };
    window.addEventListener('hx-local-service', on);
    return () => window.removeEventListener('hx-local-service', on);
  }, []);

  // Turnstile check, rendered only once the form scrolls near the viewport.
  React.useEffect(() => {
    if (!TURNSTILE_SITE_KEY || status === 'done' || !widgetRef.current) return;
    let id = null, cancelled = false;
    const start = () => loadTurnstile().then((ts) => {
      if (cancelled || !widgetRef.current) return;
      id = ts.render(widgetRef.current, {
        sitekey: TURNSTILE_SITE_KEY, appearance: 'interaction-only',
        callback: (t) => setToken(t), 'expired-callback': () => setToken(''), 'error-callback': () => setToken(''),
      });
    }).catch(() => {});
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '400px' });
    io.observe(widgetRef.current);
    return () => { cancelled = true; io.disconnect(); if (id !== null && window.turnstile) window.turnstile.remove(id); };
  }, [status === 'done']);

  const errs = {
    name: f.name.trim().length < 2 ? 'Please enter your name.' : '',
    business: f.business.trim().length < 2 ? 'Please enter your business name.' : '',
    email: !L_EMAIL_RE.test(f.email.trim()) ? 'Please enter a valid email.' : '',
  };
  const valid = !errs.name && !errs.business && !errs.email;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid || status === 'submitting') return;
    if (TURNSTILE_SITE_KEY && !token) { setStatus('error'); setError('Still checking you are human. Please try again in a moment, or email hello@hongix.com.'); return; }
    setStatus('submitting'); setError('');
    try {
      const res = await fetch('/api/local-inquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])), service: svc, support, design, hx_trap: trap, turnstile: token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatus('done');
    } catch (err) {
      setStatus('error'); setError(L_FALLBACK);
      if (TURNSTILE_SITE_KEY && window.turnstile) { window.turnstile.reset(); setToken(''); }
    }
  };

  const card = { background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: 'clamp(20px, 3vw, 32px)' };
  return (
    <section id="contact" className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <div className="hx-book-grid" style={{ display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 'var(--space-8)', alignItems: 'start', background: 'var(--grad-sunrise)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', padding: 'clamp(24px, 5vw, 56px)' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 1.2rem + 2.6vw, 50px)', margin: 0, lineHeight: 1.08 }}>{applying && svc === 'Founding Client Program' ? 'Apply for the Founding Client Program.' : "Let's build something great together."}</h2>
            <p style={{ fontSize: 'var(--text-md)', margin: '16px 0 0', maxWidth: '40ch' }}>Tell us a little about your business. We'd love to explore what we can create together.</p>
          </div>
          {status === 'done' ? (
            <div role="status" style={{ ...card, textAlign: 'center', padding: 'clamp(28px, 4vw, 44px)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, background: 'var(--mint-300)', border: '1px solid var(--line)', borderRadius: 999, fontSize: 32, marginBottom: 14 }}><i className="ph-bold ph-check-circle" /></span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, margin: '0 0 8px' }}>Thanks, {f.name.trim().split(' ')[0]}!</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: 17, margin: 0 }}>We've received your message and will get back to you at {f.email.trim()}.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate style={{ ...card, display: 'grid', gap: 14 }}>
              <input type="text" name="hx_trap" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div className="hx-price-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <InputL label="Full name" autoComplete="name" value={f.name} onChange={set('name')} error={touched ? errs.name : ''} />
                <InputL label="Business name" autoComplete="organization" value={f.business} onChange={set('business')} error={touched ? errs.business : ''} />
                <InputL label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={touched ? errs.email : ''} />
                <InputL label="Phone (optional)" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} />
              </div>
              <InputL label="Current website (optional)" placeholder="https://" autoComplete="url" value={f.website} onChange={set('website')} />
              <div>
                <span className="hx-field__label" style={{ display: 'block', marginBottom: 8 }}>Website</span>
                <div role="radiogroup" aria-label="Website" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {L_SITES.map((o) => (
                    <button type="button" role="radio" aria-checked={svc === o} key={o} onClick={() => pickSite(o)} className={'hx-tag hx-tag--interactive' + (svc === o ? ' hx-tag--active' : '')} style={{ fontSize: 14 }}>{o}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="hx-field__label" style={{ display: 'block', marginBottom: 8 }}>Monthly support</span>
                <div role="radiogroup" aria-label="Monthly support" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {L_SUPPORT.map((o) => (
                    <button type="button" role="radio" aria-checked={support === o} key={o} disabled={supportLocked(o)} onClick={() => setSupport(o)} className={'hx-tag hx-tag--interactive' + (support === o ? ' hx-tag--active' : '')} style={{ fontSize: 14, ...(supportLocked(o) ? { opacity: 0.4, cursor: 'not-allowed' } : {}) }}>{o}</button>
                  ))}
                </div>
                {svc === 'One-Page Website' && <p style={{ fontSize: 13.5, color: 'var(--ink-soft)', margin: '8px 0 0' }}>The One-Page Website needs Website Care ($79/month) for the first 3 months.</p>}
              </div>
              <div>
                <span className="hx-field__label" style={{ display: 'block', marginBottom: 8 }}>Other design work</span>
                <button type="button" aria-pressed={design} onClick={() => setDesign(!design)} className={'hx-tag hx-tag--interactive' + (design ? ' hx-tag--active' : '')} style={{ fontSize: 14 }}>{design ? '✓ ' : '+ '}Branding and marketing design</button>
              </div>
              <TextareaL label="Tell us about your business" rows={4} value={f.message} onChange={set('message')} />
              {TURNSTILE_SITE_KEY && <div ref={widgetRef} />}
              {status === 'error' && <p role="alert" style={{ margin: 0, fontSize: 15, color: '#9b1c00' }}>{error}</p>}
              <BtnL variant="ink" size="lg" full iconRight="ph-arrow-right" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : (applying && svc === 'Founding Client Program' ? 'Send application' : "Let's Talk")}</BtnL>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function LocalFooter() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--cream)' }}>
      <div className="hx-container" style={{ padding: 'var(--space-8) var(--gutter) var(--space-6)' }}>
        <div className="hx-foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'var(--space-7)', alignItems: 'start' }}>
          <div>
            <img src="/assets/hongix-logo-light.svg" alt="Hongix" style={{ height: 40, width: 'auto', display: 'block' }} />
            <p style={{ color: 'rgba(255,246,226,.7)', maxWidth: '36ch', marginTop: 14 }}>Hongix Local, by Hongix Design Labs Inc. Grande Prairie, Alberta, Canada.</p>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li><a href="mailto:hello@hongix.com" style={{ color: 'var(--cream)', textDecoration: 'none' }}>hello@hongix.com</a></li>
            <li><a href="/" style={{ color: 'var(--cream)', textDecoration: 'none' }}>hongix.com: design for startups →</a></li>
          </ul>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,246,226,.16)', marginTop: 'var(--space-7)', paddingTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13, color: 'rgba(255,246,226,.6)', fontFamily: 'var(--font-mono)' }}>
          <span>© 2026 HONGIX DESIGN LABS INC.</span>
          <span style={{ display: 'flex', gap: 20 }}><a href="#" style={{ color: 'inherit' }}>Privacy Policy</a><a href="#" style={{ color: 'inherit' }}>Terms of Service</a></span>
        </div>
      </div>
    </footer>
  );
}

const L_META = {
  title: 'Web Design and Creative Services in Grande Prairie | Hongix',
  description: 'Hongix is an independent Grande Prairie design studio offering professional websites, branding, and flexible creative support for local businesses.',
  url: 'https://hongix.com/grande-prairie/',
};

/* Page-specific head (title, description, canonical, social, local business data).
   Runs before the prerender snapshot, so crawlers get it in the HTML. */
function useLocalHead() {
  React.useEffect(() => {
    const m = L_META;
    document.title = m.title;
    const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', 'content', m.description);
    set('link[rel="canonical"]', 'href', m.url);
    set('meta[property="og:url"]', 'content', m.url);
    set('meta[property="og:title"]', 'content', m.title);
    set('meta[property="og:description"]', 'content', m.description);
    set('meta[property="og:image:alt"]', 'content', 'Hongix Local, web design and creative services in Grande Prairie');
    set('meta[name="twitter:title"]', 'content', m.title);
    set('meta[name="twitter:description"]', 'content', m.description);
    const ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'ProfessionalService',
      name: 'Hongix Local', parentOrganization: { '@type': 'Organization', name: 'Hongix Design Labs Inc.', url: 'https://hongix.com/' },
      url: m.url, description: m.description, email: 'hello@hongix.com',
      address: { '@type': 'PostalAddress', addressLocality: 'Grande Prairie', addressRegion: 'AB', addressCountry: 'CA' },
      areaServed: { '@type': 'City', name: 'Grande Prairie' },
      priceRange: 'CAD',
    });
  }, []);
}

function LocalPage() {
  useLocalHead();
  React.useEffect(() => { document.documentElement.dataset.rendered = 'local'; }, []);
  return (
    <React.Fragment>
      <style>{`
        .hx-local .hx-hero-grid > *, .hx-local .hx-book-grid > * { min-width: 0; }
        .hx-local .hx-faq-tip { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 19px; height: 19px; margin-left: 6px; padding: 0; vertical-align: -3px; border: 1px solid var(--line); border-radius: 999px; background: var(--paper); color: var(--ink-soft); font-size: 11px; line-height: 1; cursor: pointer; transition: color .15s, border-color .15s, background .15s; }
        .hx-local .hx-faq-tip::after { content: ''; position: absolute; inset: -8px; }
        .hx-local .hx-faq-tip:hover { color: var(--paper); background: var(--coral-500); border-color: var(--coral-500); }
        .hx-local .hx-faq-tip:focus-visible { outline: 2px solid var(--coral-500); outline-offset: 2px; }
        .hx-local .hx-badge { white-space: normal; text-align: left; line-height: 1.35; }
        @media (max-width: 560px) { .hx-local-tag { font-size: 12px !important; padding: 3px 7px 4px !important; } .hx-hdr a[href="#top"] { margin-left: 2px !important; gap: 6px !important; } .hx-hdr .hx-container > div { gap: 8px !important; } .hx-hdr img { height: 28px !important; } .hx-hdr .hx-hdr-cta { padding-left: 12px !important; padding-right: 12px !important; } .hx-local .hx-btn { white-space: normal; text-align: center; } .hx-local .hx-why-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 561px) and (max-width: 900px) { .hx-local .hx-why-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
      <LocalHeader />
      <main className="hx-local">
        <LocalHero />
        <LocalSteps />
        <LocalWork />
        <LocalPricing />
        <LocalWhy />
        <LocalFaq />
        <LocalServices />
        <LocalContact />
      </main>
      <LocalFooter />
    </React.Fragment>
  );
}

window.LocalPage = LocalPage;
