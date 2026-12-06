/* Hongix website — WhyHongix, Testimonials. (Audience personas now live in Services.) */
const { Card: Card3, Badge: Badge3, Avatar: Avatar3 } = window.HongixDesignSystem_ffb926;
const SH3 = window.SectionHead;

const WHY = [
  ['ph-pause-circle', 'The pause feature', 'No need to pay for idle time. Pause your 31-day billing cycle anytime and bank your remaining days for later.'],
  ['ph-arrows-out-cardinal', 'Complete flexibility', 'No long-term contracts, no retainer minimums. You are only committed for the exact month you pay for. Cancel anytime.'],
];

function WhyHongix() {
  return (
    <section className="hx-section" style={{ background: 'var(--ink)' }}>
      <div className="hx-container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-7)' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 1.2rem + 2.6vw, 50px)', margin: 0, lineHeight: 1.12, textWrap: 'balance', maxWidth: 'none', marginLeft: 'auto', marginRight: 'auto', color: 'var(--cream)' }}>Design shouldn't be the bottleneck</h2>
        </div>
        {/* Substance differentiator — leads the "why" with design judgment, before the operational perks below. */}
        <div style={{ display: 'flex', gap: 18, background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
          <span style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, background: 'var(--coral-300)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', fontSize: 28 }}>
            <i className="ph-bold ph-compass" />
          </span>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-.02em', margin: '2px 0 6px' }}>Design that thinks first</h3>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: 'var(--ink-soft)', margin: 0, maxWidth: 767 }}>Great design starts with the right questions, not just a brief. Every decision is informed by a real understanding of your users and your goals, so the work does its job instead of only looking good.</p>
          </div>
        </div>
        <div className="hx-why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)' }}>
          {WHY.map(([ic, title, body], i) => (
            <div key={i} style={{ display: 'flex', gap: 18, background: 'var(--paper)', border: 'var(--bw) solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: 'var(--space-6)' }}>
              <span style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, background: 'var(--yellow-300)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', fontSize: 28 }}>
                <i className={`ph-bold ${ic}`} />
              </span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-.02em', margin: '2px 0 6px' }}>{title}</h3>
                <p style={{ fontSize: 18, lineHeight: 1.55, color: 'var(--ink-soft)', margin: 0 }}>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const QUOTES = [
  ['Hongix felt like having a senior designer on the team — without the overhead. Every request came back sharper than I imagined.', 'Mara Lin', 'Founder, Pluto Pay', 'sky'],
  ['Fresh work every couple of days kept our whole launch on schedule. The pause feature alone paid for itself.', 'Ravi Patel', 'CMO, Sundae', 'coral'],
];

function Testimonials() {
  return (
    <section className="hx-section" style={{ background: 'var(--cream-deep)' }}>
      <div className="hx-container">
        <SH3 align="center" eyebrow="In their words" title={<>Loved by the brands we <span className="hx-serif">build with</span></>} />
        <div className="hx-why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)' }}>
          {QUOTES.map(([quote, name, role, tone], i) => (
            <Card3 key={i} pad="lg" shadow="var(--shadow-md)">
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, lineHeight: 1.4, letterSpacing: '-.01em', margin: '0 0 20px' }}>&ldquo;{quote}&rdquo;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar3 name={name} tone={tone} size="md" />
                <div style={{ lineHeight: 1.25 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15 }}>{name}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{role}</div>
                </div>
              </div>
            </Card3>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WhyHongix, Testimonials });
