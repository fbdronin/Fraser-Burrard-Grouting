import React from 'react';

/**
 * Card — structural surface container.
 * Optional yellow accent bar (top or left), eyebrow, title, and footer slot.
 */
export function Card({
  children,
  eyebrow = null,
  title = null,
  accentBar = 'none',     // 'none' | 'top' | 'left'
  elevation = 'sm',       // 'none' | 'xs' | 'sm' | 'md' | 'lg'
  padding = 'md',         // 'sm' | 'md' | 'lg'
  interactive = false,
  footer = null,
  style = {},
  ...rest
}) {
  const shadows = {
    none: 'none', xs: 'var(--shadow-xs)', sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)', lg: 'var(--shadow-lg)',
  };
  const pads = { sm: 'var(--space-4)', md: 'var(--space-5)', lg: 'var(--space-6)' };
  const pad = pads[padding] || pads.md;

  const barStyle =
    accentBar === 'top'
      ? { borderTop: '4px solid var(--yellow-500)' }
      : accentBar === 'left'
      ? { borderLeft: '4px solid var(--yellow-500)' }
      : {};

  const base = {
    position: 'relative',
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    boxShadow: shadows[elevation] || shadows.sm,
    padding: pad,
    transition: 'box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)',
    ...barStyle,
    ...style,
  };

  return (
    <div
      style={base}
      onMouseEnter={interactive ? (e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      } : undefined}
      onMouseLeave={interactive ? (e) => {
        e.currentTarget.style.boxShadow = shadows[elevation] || shadows.sm;
        e.currentTarget.style.transform = 'none';
      } : undefined}
      {...rest}
    >
      {eyebrow ? (
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', fontWeight: 500,
          letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase',
          color: 'var(--color-accent-ink)', marginBottom: 'var(--space-3)',
        }}>{eyebrow}</div>
      ) : null}
      {title ? (
        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase',
          fontSize: 'var(--text-xl)', letterSpacing: 'var(--tracking-tight)',
          color: 'var(--text-strong)', margin: '0 0 var(--space-3)', lineHeight: 1.1,
        }}>{title}</h3>
      ) : null}
      {children}
      {footer ? (
        <div style={{
          marginTop: 'var(--space-5)', paddingTop: 'var(--space-4)',
          borderTop: '1px solid var(--border-subtle)',
        }}>{footer}</div>
      ) : null}
    </div>
  );
}
