import React from 'react';

/**
 * Badge — compact status / category label.
 * Use `status` for semantic state, `tone="solid"` for filled service tags.
 */
export function Badge({
  children,
  status = 'neutral',
  tone = 'soft',
  size = 'md',
  icon = null,
  style = {},
  ...rest
}) {
  const palette = {
    neutral: { soft: ['var(--steel-100)', 'var(--steel-700)'], solid: ['var(--steel-700)', 'var(--white)'] },
    brand:   { soft: ['var(--blue-100)', 'var(--blue-900)'],  solid: ['var(--blue-900)', 'var(--white)'] },
    accent:  { soft: ['var(--yellow-100)', 'var(--yellow-700)'], solid: ['var(--yellow-500)', 'var(--blue-950)'] },
    success: { soft: ['var(--success-100)', 'var(--success-600)'], solid: ['var(--success-600)', 'var(--white)'] },
    warning: { soft: ['var(--warning-100)', 'var(--warning-600)'], solid: ['var(--warning-600)', 'var(--white)'] },
    danger:  { soft: ['var(--danger-100)', 'var(--danger-600)'],  solid: ['var(--danger-600)', 'var(--white)'] },
    info:    { soft: ['var(--info-100)', 'var(--info-600)'],      solid: ['var(--info-600)', 'var(--white)'] },
  };
  const [bg, fg] = (palette[status] || palette.neutral)[tone] || palette.neutral.soft;

  const sizes = {
    sm: { padding: '2px 8px', font: 'var(--text-2xs)' },
    md: { padding: '4px 10px', font: 'var(--text-xs)' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4em',
        padding: s.padding,
        background: bg,
        color: fg,
        fontFamily: 'var(--font-mono)',
        fontSize: s.font,
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        borderRadius: 'var(--radius-xs)',
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {icon ? <span style={{ display: 'inline-flex', flex: 'none' }}>{icon}</span> : null}
      {children}
    </span>
  );
}
