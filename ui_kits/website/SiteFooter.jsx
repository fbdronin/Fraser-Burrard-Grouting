/* global React */
function SiteFooter({ onNav }) {
  const Ic = (n) => <i data-lucide={n} style={{ width: 16, height: 16 }}></i>;
  const col = { display: 'flex', flexDirection: 'column', gap: 10 };
  const head = {
    fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase',
    letterSpacing: '.16em', color: 'var(--yellow-500)', marginBottom: 6,
  };
  const link = {
    fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--blue-100)',
    background: 'none', border: 'none', textAlign: 'left', padding: 0, cursor: 'pointer',
  };
  const line = { display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--blue-100)', fontSize: 15, whiteSpace: 'nowrap' };
  return (
    <footer style={{ background: 'var(--blue-950)', color: 'var(--blue-100)' }}>
      <div style={{ height: 6, background: 'var(--hazard-stripe)' }}></div>
      <div style={{
        maxWidth: 1320, margin: '0 auto', padding: 'clamp(40px, 6vw, 72px) clamp(16px, 4vw, 48px)',
        display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 48,
      }}>
        <div>
          <img src="../../assets/logo-grouting-reversed.png" alt="Fraser Burrard Grouting" style={{ height: 64, marginBottom: 18 }} />
          <p style={{ maxWidth: 320, color: 'var(--blue-200)', fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            A division of Fraser Burrard Diving Ltd. Engineered water-ingress solutions for municipalities,
            property managers, and civil contractors across British Columbia.
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--blue-300, #B6D2EC)', border: '1px solid var(--blue-700)', padding: '4px 8px', borderRadius: 2 }}>WCB / CSA</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--blue-300, #B6D2EC)', border: '1px solid var(--blue-700)', padding: '4px 8px', borderRadius: 2 }}>Est. 1969</span>
          </div>
        </div>

        <div style={col}>
          <div style={head}>Navigate</div>
          {['Home', 'Services', 'Projects', 'About', 'Contact'].map((l) => (
            <button key={l} style={link} onClick={() => onNav(l)}>{l}</button>
          ))}
        </div>

        <div style={col}>
          <div style={head}>Get in touch</div>
          <span style={line}>{Ic('phone')} 604 940 9177</span>
          <span style={line}>{Ic('printer')} 604 940 9197</span>
          <span style={line}>{Ic('mail')} grouting@fbdiving.com</span>
          <span style={{ ...line, alignItems: 'flex-start' }}>{Ic('map-pin')} 25189 Dewdney Trunk Rd,<br />Maple Ridge, BC V4R 1X6</span>
        </div>
      </div>
      <div style={{
        borderTop: '1px solid var(--blue-800)', padding: '18px clamp(16px, 4vw, 48px)',
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--blue-300, #6FA8DC)',
      }}>
        <span>© {new Date().getFullYear()} Fraser Burrard Grouting · A Fraser Burrard Diving Ltd. division</span>
        <span>Experience that counts.</span>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteFooter });
