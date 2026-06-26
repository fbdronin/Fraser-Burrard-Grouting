/* global React */
const { Button, Badge } = window.FraserBurrardGroutingDesignSystem_bb8d02;

function SiteHeader({ current, onNav }) {
  const links = ['Home', 'Services', 'Projects', 'About', 'Contact'];
  const Ic = (n) => <i data-lucide={n} style={{ width: 16, height: 16 }}></i>;
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      {/* utility strip */}
      <div style={{
        background: 'var(--blue-950)', color: 'var(--blue-200)',
        fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.04em',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '7px clamp(16px, 4vw, 48px)',
      }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {Ic('map-pin')} Maple Ridge, BC · Serving the Lower Mainland
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--yellow-500)' }}>
            {Ic('phone')} 604 940 9177
          </span>
          <span style={{ display: 'none' }}></span>
        </span>
      </div>
      {/* main nav */}
      <div style={{
        background: 'var(--blue-900)', borderBottom: '3px solid var(--yellow-500)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(16px, 4vw, 48px)', height: 76,
      }}>
        <button onClick={() => onNav('Home')} style={{
          display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none',
          cursor: 'pointer', padding: 0,
        }}>
          <img src="../../assets/logo-grouting-reversed.png" alt="Fraser Burrard Grouting" style={{ height: 46 }} />
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase',
            color: 'var(--white)', lineHeight: .95, fontSize: 18, letterSpacing: '.01em', textAlign: 'left',
          }}>Fraser Burrard<br /><span style={{ color: 'var(--yellow-500)' }}>Grouting</span></span>
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {links.map((l) => {
            const active = current === l;
            return (
              <button key={l} onClick={() => onNav(l)} style={{
                fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase',
                fontSize: 15, letterSpacing: '.05em',
                color: active ? 'var(--yellow-500)' : 'var(--blue-100)',
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '8px 14px', borderBottom: active ? '2px solid var(--yellow-500)' : '2px solid transparent',
              }}>{l}</button>
            );
          })}
          <div style={{ marginLeft: 12 }}>
            <Button variant="accent" size="sm" icon={Ic('file-text')} onClick={() => onNav('Contact')}>Request a quote</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

Object.assign(window, { SiteHeader });
