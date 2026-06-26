import React from 'react';

/**
 * Eyebrow — mono uppercase label that sits above headings.
 * Shows a "//" prefix tick by default (industrial schematic feel).
 */
export function Eyebrow({
  children,
  tick = true,
  color = 'var(--color-accent-ink)',
  style = {},
  ...rest
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5em',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-2xs)',
        fontWeight: 500,
        letterSpacing: 'var(--tracking-eyebrow)',
        textTransform: 'uppercase',
        color,
        ...style,
      }}
      {...rest}
    >
      {tick ? <span style={{ opacity: 0.7 }}>//</span> : null}
      {children}
    </div>
  );
}
