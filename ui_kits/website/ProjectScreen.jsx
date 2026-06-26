/* global React */
const { Button, Badge, Card, Eyebrow, Stat } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function ProjectScreen({ onNav }) {
  const img = window.FBG.img;
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;

  const projects = [
    { name: 'Sanitary Trunk Main — Maple Ridge', tag: 'Municipal', meta: 'Sewer & storm mains', icon: 'waves', photo: img.hero },
    { name: 'Parkade Foundation — Burnaby', tag: 'Property Mgmt', meta: 'Foundation waterproofing', icon: 'building-2', photo: img.foam },
    { name: 'Reservoir Chamber — Coquitlam', tag: 'Municipal', meta: 'Manhole & chamber rehab', icon: 'circle-dot', photo: img.vault },
    { name: 'Elevator Pit — Strata, Vancouver', tag: 'Strata', meta: 'Sumps & elevator pits', icon: 'arrow-down-to-line', photo: img.floor },
  ];

  return (
    <div>
      {/* hero project */}
      <section style={{ position: 'relative', background: 'var(--blue-950)', overflow: 'hidden' }}>
        <img src={img.equipment} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim-hero)' }}></div>
        <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) clamp(16px, 4vw, 48px)' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <Badge status="accent" tone="solid">Featured project</Badge>
            <Badge status="brand" tone="solid">Municipal</Badge>
          </div>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(34px, 5vw, 60px)', margin: '0 0 24px', maxWidth: '20ch', lineHeight: 1.06 }}>Trunk main infiltration sealed under live flow</h1>
          <p style={{ color: 'var(--blue-100)', fontSize: 18, maxWidth: 560, margin: 0 }}>
            762mm sanitary main with chronic groundwater infiltration at multiple joints — sealed in
            three shifts with zero excavation and no service interruption.
          </p>
        </div>
      </section>

      {/* spec strip */}
      <section style={{ background: 'var(--blue-900)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '26px clamp(16px, 4vw, 48px)', display: 'flex', gap: 'clamp(24px,5vw,72px)', flexWrap: 'wrap' }}>
          <Stat value="762mm" label="Pipe ID" inverse />
          <Stat value="14" label="Joints sealed" accent inverse />
          <Stat value="3" label="Shifts on site" inverse />
          <Stat value="0" label="Excavation" inverse />
          <Stat value="100%" label="CCTV verified" inverse />
        </div>
      </section>

      {/* scope + sidebar */}
      <SectionWrap bg="var(--white)">
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 'clamp(32px, 5vw, 64px)' }}>
          <div>
            <Eyebrow>Scope of work</Eyebrow>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', margin: '12px 0 18px' }}>The challenge</h2>
            <p style={{ fontSize: 17, color: 'var(--text-body)' }}>
              Persistent inflow and infiltration was overloading the municipal treatment system during
              wet-weather events. Conventional dig-and-replace would have closed a major arterial road
              for weeks. The municipality needed the leaks stopped fast, with proof of result.
            </p>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', margin: '32px 0 18px' }}>Our approach</h2>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'CCTV survey to locate and rank every active defect.',
                'Hydrophobic polyurethane injected at each joint under pressure.',
                'Live verification pass confirming each seal before moving on.',
                'Final CCTV footage and a defect-by-defect completion report.',
              ].map((t) => (
                <li key={t} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 16, color: 'var(--text-body)' }}>
                  <span style={{ color: 'var(--success-600)', flex: 'none', marginTop: 2 }}>{Ic('check-circle-2', 20)}</span>{t}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 28, borderLeft: '4px solid var(--yellow-500)', paddingLeft: 20 }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(20px,2.5vw,28px)', color: 'var(--text-strong)', textTransform: 'uppercase', lineHeight: 1.15, margin: 0 }}>
                "They stopped the water without closing the road. We had the report in hand the same week."
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', marginTop: 10, textTransform: 'uppercase', letterSpacing: '.06em' }}>— Public Works Director</p>
            </div>
          </div>

          {/* sidebar */}
          <aside>
            <Card padding="lg" accentBar="top">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: 14 }}>Project details</div>
              {[
                ['Client', 'Municipality, Lower Mainland'],
                ['Sector', 'Public works'],
                ['Service', 'Sewer & storm mains'],
                ['Method', 'PU joint injection'],
                ['Duration', '3 shifts'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{k}</span>
                  <span style={{ color: 'var(--text-strong)', fontSize: 14, fontWeight: 600, textAlign: 'right' }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 18 }}>
                <Button variant="accent" fullWidth icon={Ic('file-text', 18)} onClick={() => onNav('Contact')}>Discuss a similar job</Button>
              </div>
            </Card>
          </aside>
        </div>
      </SectionWrap>

      {/* more projects */}
      <SectionWrap bg="var(--surface-page)">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
          <div><Eyebrow>Recent work</Eyebrow><h2 style={{ fontSize: 'clamp(26px,3.5vw,40px)', margin: '12px 0 0' }}>More projects</h2></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {projects.map((p) => (
            <Card key={p.name} interactive padding="md" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: 150, background: 'var(--blue-950)' }}>
                <img src={p.photo} alt={p.name} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', left: 12, top: 12 }}>
                  <Badge status="brand" tone="solid" size="sm">{p.tag}</Badge>
                </div>
              </div>
              <div style={{ padding: 'var(--space-5)' }}>
                <div style={{ color: 'var(--blue-700)', marginBottom: 10 }}>{Ic(p.icon, 24)}</div>
                <h3 style={{ fontSize: 19, margin: '0 0 6px' }}>{p.name}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', margin: 0, textTransform: 'uppercase', letterSpacing: '.04em' }}>{p.meta}</p>
              </div>
            </Card>
          ))}
        </div>
      </SectionWrap>
    </div>
  );
}

Object.assign(window, { ProjectScreen });
