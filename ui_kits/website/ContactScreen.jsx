/* global React */
const { Button, Badge, Card, Eyebrow, Input, Stat } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function ContactScreen() {
  const Ic = window.Ic;
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', org: '', site: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const services = window.FBG.services.map((s) => s.name);
  const [service, setService] = React.useState(services[0]);

  return (
    <div>
      <section style={{ background: 'var(--blue-900)', borderBottom: '3px solid var(--yellow-500)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)' }}>
          <Eyebrow color="var(--yellow-500)">Contact</Eyebrow>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(36px, 5vw, 64px)', margin: '14px 0 14px' }}>Get in touch about your project</h1>
          <p style={{ color: 'var(--blue-100)', fontSize: 19, maxWidth: 620, margin: 0 }}>
            Tell us what you're dealing with. For active leaks, call our 24/7 line and a specialist will respond.
          </p>
        </div>
      </section>

      <section style={{ background: 'var(--surface-page)', padding: 'clamp(48px, 6vw, 88px) clamp(16px, 4vw, 48px)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'start' }}>
          {/* form */}
          <Card padding="lg" elevation="md">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 12px' }}>
                <div style={{ color: 'var(--success-600)', display: 'flex', justifyContent: 'center', marginBottom: 16 }}>{Ic('check-circle-2', 56)}</div>
                <h2 style={{ fontSize: 30, margin: '0 0 10px' }}>Request received</h2>
                <p style={{ color: 'var(--text-body)', fontSize: 16, maxWidth: 420, margin: '0 auto 22px' }}>
                  Thanks, {form.name || 'there'}. A grouting specialist will reply within one business day.
                </p>
                <Button variant="secondary" onClick={() => { setSent(false); setForm({ name: '', email: '', org: '', site: '', message: '' }); }}>Submit another</Button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <h2 style={{ fontSize: 26, margin: '0 0 6px' }}>Request a quote</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 14.5, margin: '0 0 22px' }}>Fields marked <span style={{ color: 'var(--danger-600)' }}>*</span> are required.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Input label="Full name" required value={form.name} onChange={set('name')} placeholder="Jane Doe" />
                  <Input label="Organization" value={form.org} onChange={set('org')} placeholder="City / company / strata" />
                  <Input label="Email address" type="email" required value={form.email} onChange={set('email')} icon={Ic('mail', 16)} placeholder="you@org.ca" />
                  <Input label="Site location" value={form.site} onChange={set('site')} icon={Ic('map-pin', 16)} placeholder="City / address" />
                </div>

                <div style={{ marginTop: 16 }}>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', display: 'block', marginBottom: 6 }}>Service needed</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {services.map((s) => {
                      const active = service === s;
                      return (
                        <button type="button" key={s} onClick={() => setService(s)} style={{
                          fontFamily: 'var(--font-body)', fontSize: 13.5, fontWeight: 600,
                          padding: '8px 12px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                          border: active ? '1.5px solid var(--blue-700)' : '1.5px solid var(--border-strong)',
                          background: active ? 'var(--blue-50)' : 'var(--white)',
                          color: active ? 'var(--blue-900)' : 'var(--text-body)',
                        }}>{s}</button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <label htmlFor="msg" style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', display: 'block', marginBottom: 6 }}>What are you dealing with? <span style={{ color: 'var(--danger-600)' }}>*</span></label>
                  <textarea id="msg" required value={form.message} onChange={set('message')} rows={5} placeholder="Describe the leak, structure, and any deadlines…" style={{
                    width: '100%', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-strong)',
                    padding: 12, border: '1.5px solid var(--border-strong)', borderRadius: 'var(--radius-sm)',
                    resize: 'vertical', outline: 'none', boxSizing: 'border-box',
                  }} />
                </div>

                <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Button type="submit" variant="accent" size="lg" icon={Ic('send', 18)}>Send request</Button>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)' }}>We reply within one business day.</span>
                </div>
              </form>
            )}
          </Card>

          {/* contact sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: 'var(--blue-950)', color: 'var(--white)', borderRadius: 'var(--radius-md)', padding: 28, borderTop: '4px solid var(--yellow-500)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--yellow-500)', marginBottom: 16 }}>// Emergency line</div>
              <a href="tel:6049409177" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 38, color: 'var(--white)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                {Ic('phone', 30)} 604 940 9177
              </a>
              <p style={{ color: 'var(--blue-200)', fontSize: 15, marginTop: 12 }}>Available 24/7 for active water-ingress emergencies.</p>
            </div>

            <Card padding="lg">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  ['mail', 'grouting@fbdiving.com'],
                  ['printer', '604 940 9197'],
                  ['map-pin', '25189 Dewdney Trunk Rd, Maple Ridge, BC'],
                  ['clock', 'Mon–Fri 7:00–17:00 · 24/7 on call'],
                ].map(([ic, v]) => (
                  <div key={v} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, color: 'var(--text-body)' }}>
                    <span style={{ color: 'var(--blue-700)', flex: 'none', marginTop: 1 }}>{Ic(ic, 18)}</span>{v}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Badge status="success" size="sm" icon={Ic('shield-check', 13)}>WCB / CSA</Badge>
                <Badge status="neutral" size="sm">Est. 1969</Badge>
                <Badge status="accent" size="sm">24/7</Badge>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ContactScreen });
