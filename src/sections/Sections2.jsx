/* Hongix website — SectionHead, Steps (+ Kanban and Figma animations), Services. (About lives in Home.jsx as MeetGitta.) */
const { Button: Btn2, Badge: Badge2, Card: Card2, Tag, StepCard, Avatar: Avatar2 } = window.HongixDesignSystem_ffb926;

function SectionHead({ eyebrow, title, sub, align = 'left', maxw = '32ch', size = 'lg', titleMaxw = '20ch' }) {
  const cen = align === 'center';
  return (
    <div style={{ textAlign: align, marginBottom: 'var(--space-7)' }}>
      {eyebrow && <div style={{ marginBottom: 14 }}><Badge2 tone="coral" dot>{eyebrow}</Badge2></div>}
      <h2 style={{ fontSize: size === 'sm' ? 'var(--text-3xl)' : 'var(--text-4xl)', margin: 0, lineHeight: 1.12, textWrap: 'balance', maxWidth: titleMaxw, marginLeft: cen ? 'auto' : undefined, marginRight: cen ? 'auto' : undefined }}>{title}</h2>
      {sub && <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', margin: '14px 0 0', maxWidth: maxw, marginLeft: cen ? 'auto' : 0, marginRight: cen ? 'auto' : 0 }}>{sub}</p>}
    </div>
  );
}

/* Animated Kanban illustration — one request, crafted step by step (loops) */
function KanbanArt() {
  const Check = () => (
    <svg viewBox="0 0 20 20" style={{ width: '100%', height: '100%' }}><path d="M5 10.5 L9 14 L15 6.5" fill="none" stroke="var(--paper)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
  const Item = ({ n, label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{ position: 'relative', width: 22, height: 22, flex: 'none', borderRadius: 999, border: '1.5px solid var(--line-strong)', background: 'var(--paper)' }}>
        <span className={'kb-c' + n} style={{ position: 'absolute', inset: -1.5, opacity: 0, borderRadius: 999, background: 'var(--mint-400)', border: '1.5px solid var(--mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 4 }}><Check /></span>
      </span>
      <span style={{ position: 'relative', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
        {label}
        <span className={'kb-s' + n} style={{ position: 'absolute', left: 0, top: '54%', height: 1.5, width: '0%', background: 'var(--ink-faint)', borderRadius: 2 }} />
      </span>
    </div>
  );
  return (
    <div style={{ background: 'var(--grad-candy)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', minHeight: 430, height: '100%', position: 'relative', overflow: 'hidden' }}>
      <img src="/assets/spark.svg" alt="" style={{ position: 'absolute', top: '7%', right: '10%', width: 30, transform: 'rotate(8deg)', opacity: .9 }} />
      <span style={{ position: 'absolute', bottom: '9%', left: '11%', width: 14, height: 14, borderRadius: 999, background: 'var(--sky-400)', border: '1px solid var(--line)' }} />
      <span style={{ position: 'absolute', top: '11%', left: '14%', width: 11, height: 11, borderRadius: 999, background: 'var(--mint-400)', border: '1px solid var(--line)' }} />

      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '85%', background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '14px 16px', borderBottom: '1px solid var(--line)' }}>
          <svg viewBox="0 0 100 100" style={{ width: 18, height: 21 }} aria-hidden="true">
            <defs><linearGradient id="kbSpark" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stopColor="#FFA23E" /><stop offset="1" stopColor="#EC5A1A" /></linearGradient></defs>
            <path d="M50 1 C53 38 60 47 94 50 C60 53 53 60 50 99 C47 60 40 53 6 50 C40 47 47 38 50 1 Z" fill="url(#kbSpark)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, letterSpacing: '-.01em', color: 'var(--ink)', whiteSpace: 'nowrap' }}>Crafting your request</span>
          <span className="kb-pulse" style={{ marginLeft: 'auto', width: 10, height: 10, borderRadius: 999, background: 'var(--mint-400)', flex: 'none' }} />
        </div>
        <div style={{ padding: 18, background: 'var(--paper-2)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>In progress</span>
          <div style={{ marginTop: 11, background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', padding: '16px 16px 18px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--ink)', marginBottom: 15 }}>Landing page · v2</div>
            <div className="kb-work" style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <Item n={1} label="Wireframe & layout" />
              <Item n={2} label="Visual design" />
              <Item n={3} label="Spacing & polish" />
              <Item n={4} label="Final review" />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 5 }}>
                <div style={{ flex: 1, height: 7, borderRadius: 999, background: 'var(--cream-deep)', overflow: 'hidden' }}>
                  <div className="kb-prog" style={{ width: '0%', height: '100%', borderRadius: 999, background: 'var(--yellow-400)' }} />
                </div>
                <span className="kb-stamp" style={{ opacity: 0, display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 11, color: 'var(--mint-500)', whiteSpace: 'nowrap' }}>
                  <svg viewBox="0 0 20 20" style={{ width: 13, height: 13 }}><path d="M4 10.5 L8.5 15 L16 5.5" fill="none" stroke="var(--mint-500)" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Animated Figma workspace — a design being built, with multiplayer cursors (loops) */
function FigmaCanvas() {
  const cur = { position: 'absolute', top: 0, left: 0, display: 'flex', alignItems: 'flex-start', gap: 2, pointerEvents: 'none' };
  const Cursor = ({ cls, name, tone, pos }) => (
    <div className={cls} style={{ ...cur, ...pos }}>
      <svg viewBox="0 0 24 24" style={{ width: 27, height: 27, flex: 'none', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.22))' }}>
        <path d="M5 2.4 L19.2 11.8 L12.3 12.7 L16.1 20.2 L13 21.6 L9.2 14 L5 17.8 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.7} strokeLinejoin="round" />
      </svg>
      <span style={{ background: tone, color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, padding: '3px 8px', borderRadius: 6, marginTop: 13, whiteSpace: 'nowrap' }}>{name}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* artboard being designed */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: '72%', minWidth: 220, background: 'var(--paper)', border: '1px solid rgba(28,22,6,.16)', borderRadius: 12, boxShadow: '0 18px 38px rgba(18,52,60,.22)', padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ position: 'absolute', top: -22, left: 2, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,.92)' }}>Hero / v3</span>
        <div className="fig-el1" style={{ height: 72, borderRadius: 8, background: 'var(--grad-sunrise)' }} />
        <div className="fig-el2" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ height: 10, width: '74%', borderRadius: 999, background: 'var(--cream-deep)' }} />
          <span style={{ height: 10, width: '52%', borderRadius: 999, background: 'var(--cream-deep)' }} />
        </div>
        <div className="fig-el3" style={{ display: 'flex', gap: 9, marginTop: 2 }}>
          <span style={{ height: 30, width: 92, borderRadius: 8, background: 'var(--coral-400)' }} />
          <span style={{ height: 30, width: 60, borderRadius: 8, background: 'var(--cream-deep)' }} />
        </div>
      </div>
      {/* multiplayer cursors */}
      <Cursor cls="fig-cur1" name="Gitta" tone="var(--coral-400)" pos={{ left: '12%', top: '50%' }} />
      <Cursor cls="fig-cur2" name="You" tone="var(--lilac-400)" pos={{ left: '64%', top: '14%' }} />
    </div>
  );
}


/* Step 3 — the delivery moment: delivered in 48h, a comment resolved, the client approves,
   shipped. Loops; with reduced motion it shows the finished, approved state. */
function DeliveredArt() {
  const mono = { fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 10.5, letterSpacing: '.04em' };
  return (
    <div style={{ position: 'relative', minHeight: 430, height: '100%', background: 'var(--grad-sunrise)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
      <img src="/assets/spark.svg" alt="" style={{ position: 'absolute', top: '8%', left: '10%', width: 26, transform: 'rotate(-10deg)', opacity: .9 }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '82%', maxWidth: 360 }}>
        <span className="dl-badge" style={{ position: 'absolute', top: -14, right: 14, zIndex: 2, ...mono, display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--ink)', color: 'var(--cream)', padding: '6px 11px', borderRadius: 999, boxShadow: 'var(--shadow-md)' }}>
          <span style={{ width: 7, height: 7, borderRadius: 9, background: 'var(--mint-400)' }} />Delivered · 48h
        </span>
        <div style={{ position: 'relative', background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: 16 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--ink)', marginBottom: 12 }}>Landing page · v2</div>
          {/* thumbnail of the Figma hero, for continuity with step 2 */}
          <div style={{ border: '1px solid var(--line)', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, background: 'var(--paper-2)' }}>
            <div style={{ height: 38, borderRadius: 6, background: 'var(--grad-sunrise)' }} />
            <span style={{ height: 7, width: '70%', borderRadius: 9, background: 'var(--cream-deep)' }} />
            <span style={{ height: 7, width: '48%', borderRadius: 9, background: 'var(--cream-deep)' }} />
          </div>
          {/* review comment, resolved */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12, padding: '8px 10px', border: '1px solid var(--line)', borderRadius: 10 }}>
            <span style={{ width: 22, height: 22, flex: 'none', borderRadius: 999, background: 'var(--lilac-400)', color: '#fff', ...mono, fontSize: 10, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>Y</span>
            <span className="dl-comment" style={{ fontSize: 13, color: 'var(--ink-soft)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1, minWidth: 0 }}>Make the CTA a bit bolder?</span>
            <span className="dl-resolved" style={{ ...mono, fontSize: 10, color: 'var(--mint-500)', display: 'inline-flex', alignItems: 'center', gap: 3, flex: 'none' }}>
              <svg viewBox="0 0 20 20" style={{ width: 12, height: 12 }}><path d="M4 10.5 L8.5 15 L16 5.5" fill="none" stroke="var(--mint-500)" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
              Resolved
            </span>
          </div>
          {/* approve → approved */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 124, height: 34, padding: '0 16px', borderRadius: 999, background: 'var(--ink)', color: 'var(--cream)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13.5 }}>Approve</span>
              <span className="dl-approved" style={{ position: 'absolute', inset: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 999, background: 'var(--mint-400)', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13.5, whiteSpace: 'nowrap' }}>Approved ✓</span>
            </span>
            <span style={{ fontSize: 12.5, color: 'var(--ink-faint)' }}>or request a revision</span>
          </div>
          <span className="dl-ship" style={{ position: 'absolute', right: 14, bottom: 14, ...mono, fontSize: 12, color: 'var(--coral-400)', border: '2px solid var(--coral-400)', borderRadius: 6, padding: '4px 9px', transform: 'rotate(-8deg)', background: 'var(--paper)' }}>SHIPPED</span>
          {/* the client's pointer */}
          <div className="dl-cur" style={{ position: 'absolute', left: '18%', top: '86%', display: 'flex', alignItems: 'flex-start', gap: 2, pointerEvents: 'none' }}>
            <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, flex: 'none', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.22))' }}>
              <path d="M5 2.4 L19.2 11.8 L12.3 12.7 L16.1 20.2 L13 21.6 L9.2 14 L5 17.8 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.7} strokeLinejoin="round" />
            </svg>
            <span style={{ background: 'var(--lilac-400)', color: '#fff', ...mono, padding: '3px 8px', borderRadius: 6, marginTop: 12, whiteSpace: 'nowrap' }}>You</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Steps({ refEl }) {
  /* How the partnership runs day to day: three columns, each step paired with its own
     animation (visual on top, step card below). Stacks to one column under 1000px. */
  const fig = { margin: 0, display: 'flex', flexDirection: 'column', gap: 12 };
  const cap = { fontSize: 14, color: 'var(--ink-soft)', textAlign: 'center', minHeight: 42 };
  const panel = { position: 'relative', minHeight: 430, height: '100%', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' };
  return (
    <section id="how" ref={refEl} className="hx-section">
      <div className="hx-container">
        <SectionHead align="center" eyebrow="How it works" title={<>Request, review, <span className="hx-serif">ship</span>.</>}
          titleMaxw="none" maxw="none" sub="No meetings required. Everything happens on your board and in a shared Figma file." />
        <div className="hx-how">
          <div className="hx-how__col">
            <figure style={fig}>
              <KanbanArt />
              <figcaption style={cap}>Your board: one request at a time, crafted step by step.</figcaption>
            </figure>
            <StepCard step="1" icon="ph-kanban" iconTone="sky" title="Add a request">
              Queue unlimited requests on your board, with all the context you want: briefs, links, Loom videos.
            </StepCard>
          </div>
          <div className="hx-how__col">
            <figure style={fig}>
              <div className="hx-how__figma" style={{ ...panel, background: 'var(--grad-sky)' }}>
                <FigmaCanvas />
              </div>
              <figcaption style={cap}>Work in Figma together. Watch it take shape, no meetings required.</figcaption>
            </figure>
            <StepCard step="2" icon="ph-figma-logo" iconTone="coral" title="Watch it take shape">
              One active request at a time, designed in a shared Figma file you can open anytime. No meetings required.
            </StepCard>
          </div>
          <div className="hx-how__col">
            <figure style={fig}>
              <DeliveredArt />
              <figcaption style={cap}>Review, approve, ship. Revisions built in.</figcaption>
            </figure>
            <StepCard step="3" icon="ph-rocket-launch" iconTone="yellow" title="Review and ship">
              Delivered in 48 hours on average, with revisions built in. Pause or cancel anytime.
            </StepCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Services grouped around startup outcomes, not a flat checklist. */
const SERVICE_GROUPS = [
  ['Product', 'ph-cube', 'var(--sky-300)', [
    ['ph-app-window', 'SaaS UI'], ['ph-device-mobile', 'Mobile apps'], ['ph-chart-line', 'Dashboards'],
    ['ph-cursor-click', 'UX improvements'], ['ph-flow-arrow', 'User flows'], ['ph-squares-four', 'Design systems'],
  ]],
  ['Launch', 'ph-rocket-launch', 'var(--yellow-300)', [
    ['ph-browser', 'Landing pages'], ['ph-globe', 'Marketing websites'],
    ['ph-flag', 'Product launches'], ['ph-pen-nib', 'Brand identity'],
    ['ph-film-strip', 'Video editing'], ['ph-video', 'Motion & video'],
  ]],
  ['Growth', 'ph-trend-up', 'var(--coral-300)', [
    ['ph-megaphone', 'Campaign assets'], ['ph-palette', 'Marketing design'], ['ph-file-text', 'Sales collateral'],
    ['ph-cards', 'Presentation design'], ['ph-instagram-logo', 'Social assets'],
  ]],
];

function Services({ refEl }) {
  return (
    <section id="services" ref={refEl} className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <SectionHead size="sm" eyebrow="Services" titleMaxw="none" maxw="none" title={<>What you can drop in your <span className="hx-serif">queue</span>.</>}
          sub="One subscription covers the full range of creative work your brand needs." />
        <div className="hx-svc-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-6)' }}>
          {SERVICE_GROUPS.map(([group, gic, tone, items], i) => (
            <div key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span style={{ width: 40, height: 40, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: tone, border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xs)', fontSize: 20 }}><i className={`ph-bold ${gic}`} /></span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-.02em' }}>{group}</span>
              </div>
              <div className="hx-svc-items" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 10 }}>
                {items.map(([ic, l], j) => <Tag key={j} icon={ic} style={{ width: '100%' }}>{l}</Tag>)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

Object.assign(window, { SectionHead, Steps, Services });
