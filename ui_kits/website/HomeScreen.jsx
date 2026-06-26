/* global React */
const { Button, Badge, Card, Eyebrow, Stat } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function Ic(n, sz = 18) { return <i data-lucide={n} style={{ width: sz, height: sz }}></i>; }

function SectionWrap({ children, bg = 'var(--surface-page)', pad = 'clamp(56px, 7vw, 104px)' }) {
  return (
    <section style={{ background: bg, padding: `${pad} clamp(16px, 4vw, 48px)` }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>{children}</div>
    </section>
  );
}

function HomeScreen({ onNav }) {
  const services = window.FBG.services;
  const img = window.FBG.img;

  return (
    <div>
      {/* ===== HERO ===== */}
      <section style={{ position: 'relative', background: 'var(--blue-950)', overflow: 'hidden' }}>
        <img src={img.hero} alt="" style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', opacity: 0.55,
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim-hero)' }}></div>
        <div style={{
          position: 'relative', maxWidth: 1320, margin: '0 auto',
          padding: 'clamp(64px, 9vw, 128px) clamp(16px, 4vw, 48px) clamp(48px, 6vw, 88px)',
        }}>
          <Eyebrow color="var(--yellow-500)">Water ingress control · injection grouting</Eyebrow>
          <h1 style={{
            color: 'var(--white)', fontSize: 'clamp(44px, 7vw, 88px)', margin: '16px 0 0',
            maxWidth: 16 + 'ch', lineHeight: .95,
          }}>Water stops<br /><span style={{ color: 'var(--yellow-500)' }}>here.</span></h1>
          <p style={{
            color: 'var(--blue-100)', fontSize: 'clamp(17px, 2vw, 21px)', maxWidth: 560,
            margin: '24px 0 0', lineHeight: 1.5,
          }}>
            Polyurethane and acrylic injection that seals active leaks in sewers, pipes, and
            foundations — under pressure, with minimal disruption to your site.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 36, flexWrap: 'wrap' }}>
            <Button variant="accent" size="lg" icon={Ic('file-text', 20)} onClick={() => onNav('Contact')}>Request a site assessment</Button>
            <Button variant="secondary" size="lg" onClick={() => onNav('Services')}
              style={{ color: 'var(--white)', borderColor: 'var(--white)' }}>View our services</Button>
          </div>
        </div>
        {/* stat bar */}
        <div style={{ position: 'relative', background: 'rgba(12,34,55,0.72)', borderTop: '1px solid var(--blue-800)' }}>
          <div style={{
            maxWidth: 1320, margin: '0 auto', padding: '22px clamp(16px, 4vw, 48px)',
            display: 'flex', gap: 'clamp(24px, 5vw, 72px)', flexWrap: 'wrap',
          }}>
            <Stat value="55+" label="Years of experience" inverse />
            <Stat value="24/7" label="Emergency call-out" accent inverse />
            <Stat value="762mm" label="Min. pipe ID inspected" inverse />
            <Stat value="WCB" label="CSA-certified crews" inverse />
          </div>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <SectionWrap pad="clamp(48px, 6vw, 88px)">
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 'clamp(32px, 5vw, 72px)', alignItems: 'center' }}>
          <div>
            <Eyebrow>A new division of Fraser Burrard Diving</Eyebrow>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 46px)', margin: '14px 0 18px' }}>An engineering approach to every leak.</h2>
            <p style={{ fontSize: 18, color: 'var(--text-body)', maxWidth: 560 }}>
              Since 1969, Fraser Burrard has brought engineering rigour to difficult underwater and
              below-grade work. Our grouting division applies that same discipline to water ingress —
              we diagnose the source, specify the right resin, and document the fix.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 22, flexWrap: 'wrap' }}>
              {window.FBG.audiences.map((a) => <Badge key={a} status="brand">{a}</Badge>)}
            </div>
          </div>
          <div style={{
            background: 'var(--blue-900)', borderTop: '4px solid var(--yellow-500)',
            borderRadius: 'var(--radius-md)', padding: 'clamp(24px, 3vw, 36px)', color: 'var(--white)',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--yellow-500)', marginBottom: 18 }}>// Why Fraser Burrard</div>
            {[
              ['shield-check', 'Certified & insured', 'WCB / CSA compliant crews on every site.'],
              ['gauge', 'Fast response', 'Emergency leak control, on call around the clock.'],
              ['clipboard-check', 'Documented results', 'CCTV and reporting accompany every job.'],
              ['leaf', 'Eco-conscious', 'Low-impact methods that protect the surrounding ground.'],
            ].map(([ic, t, d]) => (
              <div key={t} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: '1px solid var(--blue-800)' }}>
                <span style={{ color: 'var(--yellow-500)', flex: 'none', marginTop: 2 }}>{Ic(ic, 22)}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 17 }}>{t}</div>
                  <div style={{ color: 'var(--blue-200)', fontSize: 14.5 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrap>

      {/* ===== SERVICES GRID ===== */}
      <SectionWrap bg="var(--white)">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 36 }}>
          <div>
            <Eyebrow>What we seal</Eyebrow>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 46px)', margin: '12px 0 0' }}>Injection grouting services</h2>
          </div>
          <Button variant="ghost" iconRight icon={Ic('arrow-right')} onClick={() => onNav('Services')}>All services</Button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {services.slice(0, 6).map((s, i) => (
            <Card key={s.name} eyebrow={`0${i + 1}`} title={s.name} accentBar={i === 0 ? 'top' : 'none'} interactive
              footer={<Button variant="ghost" iconRight icon={Ic('arrow-right', 16)} size="sm" onClick={() => onNav('Services')}>Details</Button>}>
              <div style={{ color: 'var(--blue-700)', marginBottom: 12 }}>{Ic(s.icon, 26)}</div>
              <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--text-body)' }}>{s.blurb}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {s.tags.map((t) => <Badge key={t} status="neutral" size="sm">{t}</Badge>)}
              </div>
            </Card>
          ))}
        </div>
      </SectionWrap>

      {/* ===== PROCESS BAND ===== */}
      <SectionWrap bg="var(--blue-900)">
        <Eyebrow color="var(--yellow-500)">How we work</Eyebrow>
        <h2 style={{ color: 'var(--white)', fontSize: 'clamp(28px, 4vw, 44px)', margin: '12px 0 40px' }}>Four steps from leak to documented fix</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[
            ['search', 'Assess', 'Site visit, CCTV, and source diagnosis.'],
            [' clipboard-pen'.trim(), 'Specify', 'The right resin and pressure for the conditions.'],
            ['syringe', 'Inject', 'Sealing under pressure, with live verification.'],
            ['file-check', 'Document', 'Report, footage, and warranty on completion.'],
          ].map(([ic, t, d], i) => (
            <div key={t} style={{ borderTop: '3px solid var(--yellow-500)', paddingTop: 18 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--blue-200)' }}>0{i + 1}</div>
              <div style={{ color: 'var(--yellow-500)', margin: '10px 0' }}>{Ic(ic, 26)}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 22, color: 'var(--white)' }}>{t}</div>
              <p style={{ color: 'var(--blue-200)', fontSize: 14.5, margin: '8px 0 0' }}>{d}</p>
            </div>
          ))}
        </div>
      </SectionWrap>

      {/* ===== CTA ===== */}
      <section style={{ background: 'var(--yellow-500)' }}>
        <div style={{
          maxWidth: 1320, margin: '0 auto', padding: 'clamp(40px, 5vw, 72px) clamp(16px, 4vw, 48px)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24,
        }}>
          <div>
            <h2 style={{ color: 'var(--blue-950)', fontSize: 'clamp(28px, 4vw, 44px)', margin: 0 }}>Have an active leak?</h2>
            <p style={{ color: 'var(--blue-900)', fontSize: 18, margin: '8px 0 0', fontWeight: 500 }}>Talk to a grouting specialist about your site today.</p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Button variant="primary" size="lg" icon={Ic('phone', 20)}>604 940 9177</Button>
            <Button size="lg" onClick={() => onNav('Contact')}
              style={{ background: 'var(--blue-950)', borderColor: 'var(--blue-950)', color: 'var(--white)' }}>Request a quote</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomeScreen, SectionWrap, Ic });
