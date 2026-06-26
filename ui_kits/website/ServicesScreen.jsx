/* global React */
const { Button, Badge, Card, Eyebrow, Stat } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function ServicesScreen({ onNav }) {
  const services = window.FBG.services;
  const img = window.FBG.img;
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;

  return (
    <div>
      {/* page header */}
      <section style={{ background: 'var(--blue-900)', borderBottom: '3px solid var(--yellow-500)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)' }}>
          <Eyebrow color="var(--yellow-500)">Services</Eyebrow>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(36px, 5vw, 64px)', margin: '14px 0 16px' }}>Injection grouting, end to end</h1>
          <p style={{ color: 'var(--blue-100)', fontSize: 19, maxWidth: 640, margin: 0 }}>
            We seal active water ingress at the source — in sewers and pipes, below-grade foundations,
            sumps, and structures. Every method is matched to the conditions and verified on completion.
          </p>
        </div>
      </section>

      {/* materials strip */}
      <section style={{ background: 'var(--blue-950)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '20px clamp(16px, 4vw, 48px)', display: 'flex', gap: 'clamp(20px,4vw,56px)', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.14em', color: 'var(--yellow-500)' }}>// Injection resins</span>
          {['DE NEEF\u00AE CUT', 'DE NEEF\u00AE SLV', 'DE NEEF\u00AE CFL', 'Hydrophobic / hydrophilic PU'].map((m) => (
            <span key={m} style={{ color: 'var(--blue-100)', fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <i data-lucide="check" style={{ width: 15, height: 15, color: 'var(--yellow-500)' }}></i>{m}
            </span>
          ))}
        </div>
      </section>

      {/* service list — alternating rows */}
      <SectionWrap bg="var(--white)" pad="clamp(40px, 5vw, 72px)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {services.map((s, i) => (
            <div key={s.name} style={{
              display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 24, alignItems: 'center',
              padding: '26px 0', borderBottom: '1px solid var(--border-subtle)',
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: 'var(--radius-md)', background: 'var(--blue-50)',
                border: '1px solid var(--blue-100)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--blue-700)',
              }}>{Ic(s.icon, 30)}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0, fontSize: 24 }}>{s.name}</h3>
                  {s.tags.map((t) => <Badge key={t} status="accent" size="sm">{t}</Badge>)}
                </div>
                <p style={{ margin: '6px 0 0', color: 'var(--text-body)', fontSize: 15.5, maxWidth: 720 }}>{s.blurb}</p>
              </div>
              <Button variant="secondary" size="sm" iconRight icon={Ic('arrow-right', 16)} onClick={() => onNav('Contact')}>Enquire</Button>
            </div>
          ))}
        </div>
      </SectionWrap>

      {/* feature row */}
      <SectionWrap bg="var(--surface-page)">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 4vw, 56px)', alignItems: 'center' }}>
          <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 320 }}>
            <img src={img.wall} alt="Wall crack injection from the inside face" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <Eyebrow>Trenchless by default</Eyebrow>
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', margin: '12px 0 16px' }}>Sealed from the inside — no dig, no shutdown</h2>
            <p style={{ fontSize: 17, color: 'var(--text-body)', maxWidth: 540 }}>
              Most leaks can be stopped without excavation. We inject resin directly at the defect,
              expanding to fill the void and cure into a permanent, flexible seal — often while the
              line stays in service.
            </p>
            <div style={{ display: 'flex', gap: 40, marginTop: 24, flexWrap: 'wrap' }}>
              <Stat value="0" label="Excavation required" sublabel="On most repairs" />
              <Stat value="< 24h" label="Typical turnaround" sublabel="For single-point leaks" />
            </div>
          </div>
        </div>
      </SectionWrap>

      {/* marine grouting band — leverages the Fraser Burrard dive heritage */}
      <section id="marine" style={{ background: 'var(--blue-950)', color: 'var(--white)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(48px, 6vw, 88px) clamp(16px, 4vw, 48px)', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 'clamp(28px, 4vw, 56px)', alignItems: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 14 }}>
            <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 380, borderTop: '4px solid var(--yellow-500)' }}>
              <img src={img.marineDiver} alt="Fraser Burrard diver suiting up for an underwater grouting job" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 380 }}>
              <img src={img.marineWeld} alt="Waterfront steel and seawall work over the river" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <Eyebrow color="var(--yellow-500)">Marine &amp; underwater grouting</Eyebrow>
            <h2 style={{ color: 'var(--white)', fontSize: 'clamp(28px, 3.8vw, 46px)', margin: '12px 0 16px' }}>Where grouting meets the waterline</h2>
            <p style={{ fontSize: 17, color: 'var(--blue-100)', maxWidth: 560 }}>
              Our grouting division is backed by Fraser Burrard Diving&rsquo;s commercial dive teams — over
              50 years of work in strong current, zero visibility, and cold water to depths past 50 metres.
              That reach lets us seal what land-based crews can&rsquo;t: seawalls and abutments, intake and
              outfall structures, dam faces, and submerged joints and penetrations.
            </p>
            <ul style={{ margin: '18px 0 0', padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
              {['Seawalls & abutments', 'Intakes & outfalls', 'Dam faces & spillways', 'Submerged joints'].map((t) => (
                <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 15.5, color: 'var(--blue-100)' }}>
                  <i data-lucide="anchor" style={{ width: 16, height: 16, color: 'var(--yellow-500)', flex: 'none' }}></i>{t}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 26 }}>
              <Button variant="accent" icon={Ic('file-text', 18)} onClick={() => onNav('Contact')}>Discuss a marine project</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ServicesScreen });
