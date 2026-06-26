import React from 'react';

/**
 * Input — labelled text field with optional hint / error and leading icon.
 */
export function Input({
  label = null,
  hint = null,
  error = null,
  required = false,
  icon = null,
  id,
  style = {},
  ...rest
}) {
  const inputId = id || (label ? `in-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined);
  const hasError = !!error;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label ? (
        <label htmlFor={inputId} style={{
          fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600,
          color: 'var(--text-strong)', display: 'flex', gap: '4px',
        }}>
          {label}
          {required ? <span style={{ color: 'var(--danger-600)' }}>*</span> : null}
        </label>
      ) : null}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon ? (
          <span style={{
            position: 'absolute', left: '12px', display: 'inline-flex',
            color: 'var(--text-muted)', pointerEvents: 'none',
          }}>{icon}</span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={hasError}
          style={{
            width: '100%',
            height: '44px',
            padding: icon ? '0 14px 0 38px' : '0 14px',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-base)',
            color: 'var(--text-strong)',
            background: 'var(--white)',
            border: `1.5px solid ${hasError ? 'var(--danger-600)' : 'var(--border-strong)'}`,
            borderRadius: 'var(--radius-sm)',
            outline: 'none',
            transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)',
            ...style,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = hasError ? 'var(--danger-600)' : 'var(--blue-600)';
            e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? 'var(--danger-100)' : 'var(--blue-100)'}`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = hasError ? 'var(--danger-600)' : 'var(--border-strong)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          {...rest}
        />
      </div>

      {hasError ? (
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--danger-600)' }}>{error}</span>
      ) : hint ? (
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span>
      ) : null}
    </div>
  );
}
