import React from 'react';

/**
 * Stat — a single mono metric with label, for spec strips and proof points.
 */
export function Stat({
  value,
  label,
  sublabel = null,
  align = 'left',
  inverse = false,
  accent = false,
  style = {},
  ...rest
}) {
  const numColor = accent ? 'var(--yellow-500)' : inverse ? 'var(--white)' : 'var(--text-strong)';
  const labelColor = inverse ? 'var(--blue-200)' : 'var(--text-muted)';

  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontWeight: 600,
        fontSize: 'var(--text-4xl)', lineHeight: 1, color: numColor,
        letterSpacing: '-0.02em',
      }}>{value}</div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', fontWeight: 500,
        letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase',
        color: labelColor, marginTop: 'var(--space-2)',
      }}>{label}</div>
      {sublabel ? (
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)',
          color: inverse ? 'var(--blue-200)' : 'var(--text-body)', marginTop: '4px',
        }}>{sublabel}</div>
      ) : null}
    </div>
  );
}
