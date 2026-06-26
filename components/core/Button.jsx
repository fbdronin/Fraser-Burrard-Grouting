import React from 'react';

/**
 * Button — Fraser Burrard Grouting primary action control.
 * Industrial, square-ish, confident. Pass an icon node via `icon`.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = false,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '0 14px', height: 36, font: 'var(--text-sm)' },
    md: { padding: '0 20px', height: 44, font: 'var(--text-base)' },
    lg: { padding: '0 28px', height: 54, font: 'var(--text-lg)' },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: 'var(--blue-900)',
      color: 'var(--white)',
      border: '2px solid var(--blue-900)',
    },
    accent: {
      background: 'var(--yellow-500)',
      color: 'var(--blue-950)',
      border: '2px solid var(--yellow-500)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--blue-900)',
      border: '2px solid var(--blue-900)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--blue-700)',
      border: '2px solid transparent',
    },
    danger: {
      background: 'var(--danger-600)',
      color: 'var(--white)',
      border: '2px solid var(--danger-600)',
    },
  };
  const v = variants[variant] || variants.primary;

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5em',
    flexDirection: iconRight ? 'row-reverse' : 'row',
    width: fullWidth ? '100%' : 'auto',
    height: s.height,
    padding: s.padding,
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: s.font,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    lineHeight: 1,
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard), filter var(--duration-fast) var(--ease-standard)',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    ...v,
    ...style,
  };

  const hoverFor = (e, on) => {
    if (disabled) return;
    if (variant === 'secondary' || variant === 'ghost') {
      e.currentTarget.style.background = on ? 'var(--blue-50)' : 'transparent';
    } else {
      e.currentTarget.style.filter = on ? 'brightness(1.08)' : 'none';
    }
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={base}
      onMouseEnter={(e) => hoverFor(e, true)}
      onMouseLeave={(e) => { hoverFor(e, false); e.currentTarget.style.transform = 'none'; }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(1px)'; }}
      onMouseUp={(e) => { if (!disabled) e.currentTarget.style.transform = 'none'; }}
      {...rest}
    >
      {icon ? <span style={{ display: 'inline-flex', flex: 'none' }}>{icon}</span> : null}
      {children ? <span>{children}</span> : null}
    </button>
  );
}
