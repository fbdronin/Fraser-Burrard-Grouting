/* global React */
const { Button, Badge, Eyebrow, Stat } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function AboutScreen({ onNav }) {
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;
  const img = window.FBG.img;

  return (
    <div>
      <section style={{ background: 'var(--blue-900)', borderBottom: '3px solid var(--yellow-500)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)' }}>
          <Eyebrow color="var(--yellow-500)">About</Eyebrow>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(36px, 5vw, 64px)', margin: '14px 0 14px' }}>Experience that counts — now above the waterline</h1>
          <p style={{ color: 'var(--blue-100)', fontSize: 19, maxWidth: 660, margin: 0 }}>
            Fraser Burrard Grouting is the injection and water-ingress division of Fraser Burrard Diving Ltd.,
            one of the largest commercial diving operations in Canada.
          </p>
        </div>
      </section>

      <SectionWrap bg="var(--white)">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }}>
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', margin: '12px 0 16px' }}>Half a century of solving water problems</h2>
            <p style={{ fontSize: 17, color: 'var(--text-body)', maxWidth: 560 }}>
              Since 1969 we've brought an engineering approach to difficult underwater and below-grade work —
              analyzing the problem, then implementing the most cost-conscious way to solve it. The grouting
              division extends that expertise to sealing leaks in sewers, pipes, foundations, and structures.
            </p>
            <p style={{ fontSize: 17, color: 'var(--text-body)', maxWidth: 560 }}>
              Our business is built on personal contact and service. Clients count on us for a fast,
              professional response at a fair price — and a reputation for doing the work others can't.
            </p>
          </div>
          <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 340 }}>
            <img src={img.floor} alt="Parkade slab injection sealing active ingress" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </SectionWrap>

      <section style={{ background: 'var(--blue-900)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(40px,5vw,72px) clamp(16px, 4vw, 48px)', display: 'flex', gap: 'clamp(24px,5vw,72px)', flexWrap: 'wrap' }}>
          <Stat value="1969" label="Established" inverse />
          <Stat value="55+" label="Years operating" accent inverse />
          <Stat value="24/7" label="Emergency response" inverse />
          <Stat value="BC" label="Lower Mainland & beyond" inverse />
        </div>
      </section>

      <SectionWrap bg="var(--white)">
        <Eyebrow>What we value</Eyebrow>
        <h2 style={{ fontSize: 'clamp(26px,3.5vw,42px)', margin: '12px 0 32px' }}>How we run every job</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {[
            ['shield-check', 'Safety first', 'WCB / CSA-certified crews and rigorous site procedures on every project.'],
            ['ruler', 'Engineering rigour', 'We diagnose the source and specify the right method — not a one-size guess.'],
            ['handshake', 'Straight talk', 'Clear scope, fair pricing, and documented results you can hand to council.'],
          ].map(([ic, t, d]) => (
            <div key={t} style={{ borderTop: '4px solid var(--yellow-500)', paddingTop: 18 }}>
              <div style={{ color: 'var(--blue-700)', marginBottom: 12 }}>{Ic(ic, 28)}</div>
              <h3 style={{ fontSize: 22, margin: '0 0 8px' }}>{t}</h3>
              <p style={{ color: 'var(--text-body)', fontSize: 15.5, margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <Button variant="accent" size="lg" icon={Ic('file-text', 20)} onClick={() => onNav('Contact')}>Request a site assessment</Button>
        </div>
      </SectionWrap>
    </div>
  );
}

Object.assign(window, { AboutScreen });
