/* Hongix website — homepage trust & entry sections:
   ExperienceStrip (who Gitta has worked with), SelectedWork (real case studies),
   MeetGitta (the founder), Teardown (the free first step).
   Data for SelectedWork comes from Work.jsx (window.WORK_CHAPTERS). */
const { Button: BtnH, Badge: BadgeH } = window.HongixDesignSystem_ffb926;
const SHH = window.SectionHead;

// Gitta's photo (About circle + Teardown camera bubble). Set to '' to fall back to a
// monogram / gradient circle.
const GITTA_PHOTO = '/assets/people/gitta.jpg';

// Website-design portfolio (Gitta's Figma prototype). Shared with Work.jsx via window.
const PORTFOLIO_URL = 'https://www.figma.com/proto/7Rn1FZK5whghhOnShJGn7A/Gitta-s-workspace?node-id=1318-853&viewport=-591%2C-196%2C0.07&t=mF2lSkMwVZlL5euj-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1';
window.PORTFOLIO_URL = PORTFOLIO_URL;

const MONO = { fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase' };

/* Names, not logos: logos need each company's permission. Clients and past
   employers are labelled separately so nothing implies a client relationship
   that didn't exist. Each entry can later carry a `quote` ({ text, by }) —
   it renders at the bottom of that company's tile. */
// Current senior public-sector role: shown without naming the employer (kept private on purpose).
const WORKED_NOW = { name: 'A Canadian municipality', kind: 'Public sector · Now', what: 'Senior lead for visual brand governance: campaigns, guidelines and external agencies', tone: 'var(--ink)', wide: true };

const WORKED_WITH = [
  { name: 'Swedish Door Co.', kind: 'Client', what: 'Story-led campaign videos', tone: 'var(--coral-400)', href: '/blog/swedish-door-storytelling-campaign/' },
  { name: 'Honey Badger Labs', kind: 'Client', what: 'Graphics, web, video & motion', tone: 'var(--yellow-400)', href: '/blog/honey-badger-labs-homepage/' },
  { name: 'U7 Solutions', kind: 'Client', what: 'Campaigns & websites', tone: 'var(--mint-400)' },
  { name: 'Creaba', kind: 'Client', what: 'A brand character, Mokumo', tone: 'var(--lilac-400)' },
  { name: 'Nokia', kind: 'In-house', what: 'UX research', tone: 'var(--sky-400)' },
  { name: 'beepnow Systems', kind: 'In-house', what: 'Product UI · Tokyo', tone: 'var(--coral-300)', href: '/blog/beepdelivery-phone-orders/' },
];

function WorkedTile({ w, i }) {
  const Tag = w.href ? 'a' : 'div';
  return (
    <Tag {...(w.href ? { href: w.href } : {})} className={'hx-ww' + (w.href ? ' hx-ww--link' : '') + (w.wide ? ' hx-ww--wide' : '')} style={{ '--ww-tone': w.tone }}>
      <span className="hx-ww__bar" aria-hidden="true" />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span className="hx-ww__num" style={{ ...MONO, fontSize: 10.5, color: 'var(--ink-faint)' }}>{w.wide ? 'Today' : String(i + 1).padStart(2, '0')}</span>
        <span className="hx-ww__kind" style={{ ...MONO, fontSize: 10, letterSpacing: '.12em' }}>{w.kind}</span>
      </div>
      <div className="hx-ww__name">{w.name}</div>
      <div className="hx-ww__what hx-serif">{w.what}</div>
      {w.quote && (
        <blockquote style={{ margin: '6px 0 0', paddingTop: 12, borderTop: '1px dashed var(--line)', fontSize: 14.5, lineHeight: 1.5, color: 'var(--ink-soft)' }}>
          “{w.quote.text}”<cite style={{ display: 'block', marginTop: 6, fontStyle: 'normal', ...MONO, fontSize: 10, color: 'var(--ink-faint)' }}>{w.quote.by}</cite>
        </blockquote>
      )}
      {w.href && <span className="hx-ww__more">Case study <span aria-hidden="true">→</span></span>}
    </Tag>
  );
}

function ExperienceStrip() {
  return (
    <section style={{ padding: 'var(--space-5) 0 var(--space-8)' }}>
      <div className="hx-container">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px 24px', flexWrap: 'wrap', marginBottom: 18 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 1.1rem + 1.2vw, 2rem)', margin: 0, letterSpacing: '-.02em', lineHeight: 1.15 }}>
            Brands and teams I've <span className="hx-serif">designed for</span>
          </h2>
          <span style={{ ...MONO, color: 'var(--ink-faint)' }}>Clients · In-house · Public sector · 8+ years</span>
        </div>
        <div className="hx-ww-grid">
          {WORKED_WITH.map((w, i) => <WorkedTile key={w.name} w={w} i={i} />)}
          <WorkedTile w={WORKED_NOW} i={-1} />
        </div>
      </div>
    </section>
  );
}

function CaseCard({ c }) {
  const [v, l] = c.facts[0];
  return (
    <a href={c.story} className="hx-case-card" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
      <img src={c.img} alt={c.client + ' project'} loading="lazy" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block', borderBottom: '1px solid var(--line)', background: 'var(--cream-deep)' }} />
      <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <span style={{ ...MONO, fontSize: 10.5, color: 'var(--ink-faint)' }}>{c.track} · {c.sector}</span>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--ink)' }}>{c.client}</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, lineHeight: 1.2, letterSpacing: '-.02em', margin: 0, textWrap: 'balance' }}>{c.headline}</h3>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-.02em', color: c.tone }}>{v}</span>
          <span style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{l}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
          <span style={{ borderBottom: '2px solid ' + c.tone, paddingBottom: 2 }}>Read the story</span> <span aria-hidden="true">→</span>
        </span>
      </div>
    </a>
  );
}

/* Big, obviously clickable tile: icon, title, one line, arrow. */
function WorkLink({ href, external, icon, tone, title, sub }) {
  return (
    <a href={href} className="hx-track" {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      style={{ display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none', color: 'var(--ink)', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '18px 20px' }}>
      <span style={{ width: 52, height: 52, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: tone, border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', fontSize: 24 }}>
        <i className={`ph-bold ${icon}`} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: '-.01em', lineHeight: 1.2 }}>{title}</span>
        <span style={{ display: 'block', fontSize: 14, color: 'var(--ink-soft)', marginTop: 3 }}>{sub}</span>
      </span>
      <span className="hx-track__arrow" style={{ width: 40, height: 40, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999, background: 'var(--ink)', color: 'var(--cream)', fontSize: 18 }}>
        <i className={`ph-bold ${external ? 'ph-arrow-up-right' : 'ph-arrow-right'}`} />
      </span>
    </a>
  );
}

function SelectedWork() {
  const chapters = window.WORK_CHAPTERS || [];
  return (
    <section id="work" className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <SHH eyebrow="Selected work" titleMaxw="none" maxw="56ch" title={<>Work that moved <span className="hx-serif">the business forward</span>.</>}
          sub="Real projects across product, launch and growth. Each one started with a business problem, not a deliverable." />
        <div className="hx-case-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
          {chapters.map((c) => <CaseCard key={c.n} c={c} />)}
        </div>
        <div className="hx-track-grid" style={{ marginTop: 'var(--space-6)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <WorkLink href="/work/" icon="ph-app-window" tone="var(--coral-300)" title="All case studies & our products" sub="Full stories, plus Logbill and Reamly, live now" />
          <WorkLink href={PORTFOLIO_URL} external icon="ph-browser" tone="var(--yellow-300)" title="Website design portfolio" sub="Brands, sites and landing pages in Figma" />
        </div>
      </div>
    </section>
  );
}

const BACKGROUND = [
  ['ph-device-mobile', 'Product UI in Tokyo', '4.5 years as a UI designer at beepnow Systems, designing web and mobile apps.'],
  ['ph-magnifying-glass', 'UX research at Nokia', 'Research for a design system and network software: surveys, tree tests, card sorts and interviews.'],
  ['ph-megaphone', 'Brand, web and growth', 'Campaigns and websites for U7 Solutions and Swedish Door; graphics, web, video and motion for Honey Badger Labs; a brand character for Creaba.'],
  ['ph-buildings', 'Brand governance today', 'Leading visual brand standards for a Canadian municipality, from campaigns to guidelines.'],
];

function MeetGitta({ onNav }) {
  return (
    <section id="about" className="hx-section">
      <div className="hx-container">
        <div className="hx-about-grid" style={{ display: 'grid', gridTemplateColumns: '.8fr 1.2fr', gap: 'var(--space-8)', alignItems: 'center' }}>
          <div style={{ position: 'relative', maxWidth: 420, width: '100%', justifySelf: 'center' }}>
            <div style={{ aspectRatio: '4 / 5', borderRadius: 'var(--radius-xl)', border: 'var(--bw) solid var(--line)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden', background: 'var(--grad-sunrise)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {GITTA_PHOTO
                ? <img src={GITTA_PHOTO} alt="Gitta Ayu Putri, founder of Hongix" width="1000" height="1000" loading="lazy" decoding="async" style={{ width: '62%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: 'center 30%', display: 'block', borderRadius: '50%', border: '6px solid var(--paper)', boxShadow: 'var(--shadow-lg)', marginBottom: '12%' }} />
                : <span aria-hidden="true" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 120, letterSpacing: '-.06em', color: 'rgba(255,251,241,.92)' }}>GP</span>}
            </div>
            <div style={{ position: 'absolute', left: 18, bottom: 18, background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', padding: '10px 14px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15 }}>Gitta Ayu Putri</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-soft)' }}>Founder &amp; designer, Hongix</div>
            </div>
          </div>
          <div>
            <SHH size="sm" eyebrow="Meet the founder" titleMaxw="none" title={<>Hi, I'm <span className="hx-serif hx-serif--accent">Gitta</span>.</>} />
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', maxWidth: '58ch', margin: 0 }}>
              I've spent 8+ years designing products, brands and campaigns for teams in Tokyo, the US and Canada. I started Hongix to be the partner I wish early teams had: someone senior who understands the business first, then designs.
            </p>
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', maxWidth: '58ch', margin: '14px 0 0' }}>
              Every project is designed by me, start to finish. I work with only two partners at a time, so yours gets my full attention.
            </p>
            <div className="hx-bg-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 'var(--space-6)' }}>
              {BACKGROUND.map(([ic, t, d]) => (
                <div key={t} style={{ display: 'flex', gap: 12, background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '14px 16px' }}>
                  <i className={`ph-bold ${ic}`} style={{ fontSize: 20, color: 'var(--coral-500)', marginTop: 2 }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15 }}>{t}</div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-soft)', marginTop: 2 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ ...MONO, fontSize: 10.5, letterSpacing: '.08em', color: 'var(--ink-faint)', margin: '18px 0 0', lineHeight: 1.7 }}>
              BA Design &amp; Visual Communications, ITB · Kyoto University (JASSO scholar) · Postgraduate, Human-Centred Design, Algonquin College
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 'var(--space-6)' }}>
              <BtnH variant="primary" size="lg" iconRight="ph-arrow-right" onClick={() => onNav('teardown')}>Get a free teardown</BtnH>
              <BtnH variant="ghost" size="lg" iconLeft="ph-linkedin-logo" onClick={() => window.open('https://www.linkedin.com/in/gittaputri/', '_blank', 'noopener')}>LinkedIn</BtnH>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Teardown({ onNav }) {
  return (
    <section id="teardown" className="hx-section" style={{ background: 'var(--ink)' }}>
      <div className="hx-container">
        <div className="hx-about-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 'var(--space-8)', alignItems: 'center', background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-lg)', padding: 'var(--space-8)' }}>
          <div>
            <BadgeH tone="coral" dot>Free design teardown</BadgeH>
            <h2 style={{ fontSize: 'var(--text-3xl)', margin: '16px 0 0', lineHeight: 1.12, textWrap: 'balance', maxWidth: '22ch' }}>
              See what's holding your site back, <span className="hx-serif">before you spend anything</span>.
            </h2>
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', maxWidth: '48ch', margin: '14px 0 0' }}>
              Send your website or product. I'll record a 5 to 10 minute video on the three issues costing you the most, and how to fix them. Usually within five business days. No call, no obligation.
            </p>
            <div style={{ marginTop: 'var(--space-6)' }}>
              <BtnH variant="primary" size="lg" iconRight="ph-arrow-right" onClick={() => onNav('teardown')}>Request a teardown</BtnH>
            </div>
            <p style={{ fontSize: 13, color: 'var(--ink-faint)', margin: '12px 0 0' }}>A limited number each month, reviewed personally by Gitta.</p>
          </div>
          <div aria-hidden="true" style={{ background: 'var(--grad-sky)', border: '1px solid var(--line)', borderRadius: 'var(--radius-xl)', padding: 20 }}>
            <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              {/* A Loom-style recording: the client's site on screen, an issue circled, Gitta in the camera bubble. */}
              <div style={{ aspectRatio: '16 / 10', background: 'var(--cream-deep)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div className="td-screen" style={{ position: 'absolute', inset: '10% 8% 0', background: 'var(--paper)', border: '1px solid var(--line)', borderBottom: 'none', borderRadius: '10px 10px 0 0', padding: '9% 10% 0', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 14, borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 8 }}>
                    {[0, 1, 2].map((d) => <span key={d} style={{ width: 5, height: 5, borderRadius: 9, background: 'var(--line)' }} />)}
                  </div>
                  <div style={{ position: 'relative', width: '78%' }}>
                    <div style={{ height: 9, borderRadius: 4, background: 'rgba(26,22,13,.22)', width: '100%' }} />
                    <div style={{ height: 9, borderRadius: 4, background: 'rgba(26,22,13,.22)', width: '64%', marginTop: 5 }} />
                    <span className="td-ring td-ring--1" style={{ position: 'absolute', left: '-7%', top: -9, width: '114%', height: 40, border: '2.5px solid var(--coral-400)', borderRadius: '50%', transform: 'rotate(-3deg)' }} />
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'rgba(26,22,13,.1)', width: '58%', marginTop: 4 }} />
                  <div style={{ position: 'relative', display: 'flex', gap: 6, marginTop: 4, alignSelf: 'flex-start' }}>
                    <span style={{ width: 46, height: 14, borderRadius: 7, background: 'var(--yellow-400)' }} />
                    <span style={{ width: 46, height: 14, borderRadius: 7, border: '1px solid var(--line)' }} />
                    <span className="td-ring td-ring--2" style={{ position: 'absolute', left: -10, top: -9, right: -10, bottom: -9, border: '2.5px solid var(--coral-400)', borderRadius: '50%', transform: 'rotate(2deg)' }} />
                  </div>
                  {/* Gitta's pointer: walks the headline, then the two competing buttons. */}
                  <svg className="td-cursor" width="18" height="18" viewBox="0 0 24 24" style={{ position: 'absolute', left: '27%', top: '41%', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.25))' }}>
                    <path d="M4 2l16 9.5-7 1.8-3.6 6.7z" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                </div>
                {/* Playback bar: the recording is playing. */}
                <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: 'rgba(26,22,13,.12)' }}>
                  <span className="td-progress" style={{ display: 'block', height: '100%', width: '40%', background: 'var(--coral-400)' }} />
                </span>
                {(() => {
                  const bubble = { position: 'absolute', left: 10, bottom: 10, width: 'clamp(40px, 13%, 56px)', height: 'auto', aspectRatio: '1 / 1', borderRadius: 999, border: '3px solid var(--paper)', boxShadow: 'var(--shadow-md)' };
                  return GITTA_PHOTO
                    ? <img src={GITTA_PHOTO} alt="" width="1000" height="1000" loading="lazy" decoding="async" style={{ ...bubble, objectFit: 'cover', objectPosition: 'center 30%' }} />
                    : <span style={{ ...bubble, background: 'var(--grad-sunrise)' }} />;
                })()}
                <span style={{ position: 'absolute', right: 12, bottom: 12, ...MONO, fontSize: 10.5, background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 999, padding: '4px 10px' }}>7:42</span>
              </div>
              <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['1 · Your headline hides what you do', '2 · Proof sits below the fold', '3 · Two CTAs compete for one click'].map((t, i) => (
                  <div key={t} className={`td-issue td-issue--${i + 1}`} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>{t}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ExperienceStrip, SelectedWork, MeetGitta, Teardown });
