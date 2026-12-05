/* Hongix website — SectionHead, Steps, Services. (About lives in Home.jsx as MeetGitta.) */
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

function Steps({ refEl }) {
  return (
    <section id="how" ref={refEl} className="hx-section">
      <div className="hx-container">
        <SectionHead align="center" eyebrow="How it works" title={<>Start small, <span className="hx-serif">then go further</span>.</>}
          titleMaxw="none" maxw="none" sub="Three simple steps, each one optional. Move on only when the work has earned it." />
        <div className="hx-steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
          <StepCard step="1" icon="ph-video-camera" iconTone="yellow" title="Free teardown">
            Send your website or product. Get a short video on the three things holding it back, and how to fix them. No call, no obligation.
          </StepCard>
          <StepCard step="2" icon="ph-paint-brush-broad" iconTone="coral" title="1-Week Pilot">
            One clear goal, one week of senior work: a landing page, a product flow, or a pitch deck. $499, fully credited if you continue.
          </StepCard>
          <StepCard step="3" icon="ph-kanban" iconTone="sky" title="Ongoing partnership">
            Queue unlimited requests on your board. One active request at a time, delivered in 48 hours on average, with revisions built in. Pause or cancel anytime.
          </StepCard>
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
