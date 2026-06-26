/* @ds-bundle: {"format":3,"namespace":"FraserBurrardGroutingDesignSystem_bb8d02","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"33af922088b4","components/core/Button.jsx":"92450adb74fc","components/core/Card.jsx":"33eea657e882","components/core/Eyebrow.jsx":"55e7be332c44","components/core/Input.jsx":"c68567c5350c","components/core/Stat.jsx":"d199f42d9a37","ui_kits/website/AboutScreen.jsx":"f185c0f85ec9","ui_kits/website/ContactScreen.jsx":"e9c76fea7663","ui_kits/website/HomeScreen.jsx":"f87c2fd2f6e1","ui_kits/website/ProjectScreen.jsx":"e5b78da92e86","ui_kits/website/ServicesScreen.jsx":"2a2f600cd9b5","ui_kits/website/SiteFooter.jsx":"0945106c8f3e","ui_kits/website/SiteHeader.jsx":"2eb52537da95","ui_kits/website/data.js":"14830a00d01a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FraserBurrardGroutingDesignSystem_bb8d02 = window.FraserBurrardGroutingDesignSystem_bb8d02 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact status / category label.
 * Use `status` for semantic state, `tone="solid"` for filled service tags.
 */
function Badge({
  children,
  status = 'neutral',
  tone = 'soft',
  size = 'md',
  icon = null,
  style = {},
  ...rest
}) {
  const palette = {
    neutral: {
      soft: ['var(--steel-100)', 'var(--steel-700)'],
      solid: ['var(--steel-700)', 'var(--white)']
    },
    brand: {
      soft: ['var(--blue-100)', 'var(--blue-900)'],
      solid: ['var(--blue-900)', 'var(--white)']
    },
    accent: {
      soft: ['var(--yellow-100)', 'var(--yellow-700)'],
      solid: ['var(--yellow-500)', 'var(--blue-950)']
    },
    success: {
      soft: ['var(--success-100)', 'var(--success-600)'],
      solid: ['var(--success-600)', 'var(--white)']
    },
    warning: {
      soft: ['var(--warning-100)', 'var(--warning-600)'],
      solid: ['var(--warning-600)', 'var(--white)']
    },
    danger: {
      soft: ['var(--danger-100)', 'var(--danger-600)'],
      solid: ['var(--danger-600)', 'var(--white)']
    },
    info: {
      soft: ['var(--info-100)', 'var(--info-600)'],
      solid: ['var(--info-600)', 'var(--white)']
    }
  };
  const [bg, fg] = (palette[status] || palette.neutral)[tone] || palette.neutral.soft;
  const sizes = {
    sm: {
      padding: '2px 8px',
      font: 'var(--text-2xs)'
    },
    md: {
      padding: '4px 10px',
      font: 'var(--text-xs)'
    }
  };
  const s = sizes[size] || sizes.md;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      flex: 'none'
    }
  }, icon) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Fraser Burrard Grouting primary action control.
 * Industrial, square-ish, confident. Pass an icon node via `icon`.
 */
function Button({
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
    sm: {
      padding: '0 14px',
      height: 36,
      font: 'var(--text-sm)'
    },
    md: {
      padding: '0 20px',
      height: 44,
      font: 'var(--text-base)'
    },
    lg: {
      padding: '0 28px',
      height: 54,
      font: 'var(--text-lg)'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--blue-900)',
      color: 'var(--white)',
      border: '2px solid var(--blue-900)'
    },
    accent: {
      background: 'var(--yellow-500)',
      color: 'var(--blue-950)',
      border: '2px solid var(--yellow-500)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--blue-900)',
      border: '2px solid var(--blue-900)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--blue-700)',
      border: '2px solid transparent'
    },
    danger: {
      background: 'var(--danger-600)',
      color: 'var(--white)',
      border: '2px solid var(--danger-600)'
    }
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
    ...style
  };
  const hoverFor = (e, on) => {
    if (disabled) return;
    if (variant === 'secondary' || variant === 'ghost') {
      e.currentTarget.style.background = on ? 'var(--blue-50)' : 'transparent';
    } else {
      e.currentTarget.style.filter = on ? 'brightness(1.08)' : 'none';
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: base,
    onMouseEnter: e => hoverFor(e, true),
    onMouseLeave: e => {
      hoverFor(e, false);
      e.currentTarget.style.transform = 'none';
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'translateY(1px)';
    },
    onMouseUp: e => {
      if (!disabled) e.currentTarget.style.transform = 'none';
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      flex: 'none'
    }
  }, icon) : null, children ? /*#__PURE__*/React.createElement("span", null, children) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — structural surface container.
 * Optional yellow accent bar (top or left), eyebrow, title, and footer slot.
 */
function Card({
  children,
  eyebrow = null,
  title = null,
  accentBar = 'none',
  // 'none' | 'top' | 'left'
  elevation = 'sm',
  // 'none' | 'xs' | 'sm' | 'md' | 'lg'
  padding = 'md',
  // 'sm' | 'md' | 'lg'
  interactive = false,
  footer = null,
  style = {},
  ...rest
}) {
  const shadows = {
    none: 'none',
    xs: 'var(--shadow-xs)',
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)'
  };
  const pads = {
    sm: 'var(--space-4)',
    md: 'var(--space-5)',
    lg: 'var(--space-6)'
  };
  const pad = pads[padding] || pads.md;
  const barStyle = accentBar === 'top' ? {
    borderTop: '4px solid var(--yellow-500)'
  } : accentBar === 'left' ? {
    borderLeft: '4px solid var(--yellow-500)'
  } : {};
  const base = {
    position: 'relative',
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    boxShadow: shadows[elevation] || shadows.sm,
    padding: pad,
    transition: 'box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)',
    ...barStyle,
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: base,
    onMouseEnter: interactive ? e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    } : undefined,
    onMouseLeave: interactive ? e => {
      e.currentTarget.style.boxShadow = shadows[elevation] || shadows.sm;
      e.currentTarget.style.transform = 'none';
    } : undefined
  }, rest), eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 500,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--color-accent-ink)',
      marginBottom: 'var(--space-3)'
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      textTransform: 'uppercase',
      fontSize: 'var(--text-xl)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-strong)',
      margin: '0 0 var(--space-3)',
      lineHeight: 1.1
    }
  }, title) : null, children, footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-5)',
      paddingTop: 'var(--space-4)',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, footer) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — mono uppercase label that sits above headings.
 * Shows a "//" prefix tick by default (industrial schematic feel).
 */
function Eyebrow({
  children,
  tick = true,
  color = 'var(--color-accent-ink)',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5em',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 500,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color,
      ...style
    }
  }, rest), tick ? /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.7
    }
  }, "//") : null, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field with optional hint / error and leading icon.
 */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      width: '100%'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-strong)',
      display: 'flex',
      gap: '4px'
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--danger-600)'
    }
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '12px',
      display: 'inline-flex',
      color: 'var(--text-muted)',
      pointerEvents: 'none'
    }
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    "aria-invalid": hasError,
    style: {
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
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = hasError ? 'var(--danger-600)' : 'var(--blue-600)';
      e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? 'var(--danger-100)' : 'var(--blue-100)'}`;
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = hasError ? 'var(--danger-600)' : 'var(--border-strong)';
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest))), hasError ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--danger-600)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stat — a single mono metric with label, for spec strips and proof points.
 */
function Stat({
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
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      fontSize: 'var(--text-4xl)',
      lineHeight: 1,
      color: numColor,
      letterSpacing: '-0.02em'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 500,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color: labelColor,
      marginTop: 'var(--space-2)'
    }
  }, label), sublabel ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: inverse ? 'var(--blue-200)' : 'var(--text-body)',
      marginTop: '4px'
    }
  }, sublabel) : null);
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Eyebrow,
  Stat
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function AboutScreen({
  onNav
}) {
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;
  const img = window.FBG.img;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-900)',
      borderBottom: '3px solid var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "About"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(36px, 5vw, 64px)',
      margin: '14px 0 14px'
    }
  }, "Experience that counts \u2014 now above the waterline"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-100)',
      fontSize: 19,
      maxWidth: 660,
      margin: 0
    }
  }, "Fraser Burrard Grouting is the injection and water-ingress division of Fraser Burrard Diving Ltd., one of the largest commercial diving operations in Canada."))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'clamp(32px, 5vw, 64px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Our story"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px, 3.5vw, 44px)',
      margin: '12px 0 16px'
    }
  }, "Half a century of solving water problems"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-body)',
      maxWidth: 560
    }
  }, "Since 1969 we've brought an engineering approach to difficult underwater and below-grade work \u2014 analyzing the problem, then implementing the most cost-conscious way to solve it. The grouting division extends that expertise to sealing leaks in sewers, pipes, foundations, and structures."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-body)',
      maxWidth: 560
    }
  }, "Our business is built on personal contact and service. Clients count on us for a fast, professional response at a fair price \u2014 and a reputation for doing the work others can't.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      minHeight: 340
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.floor,
    alt: "Parkade slab injection sealing active ingress",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-900)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(40px,5vw,72px) clamp(16px, 4vw, 48px)',
      display: 'flex',
      gap: 'clamp(24px,5vw,72px)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "1969",
    label: "Established",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "55+",
    label: "Years operating",
    accent: true,
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "24/7",
    label: "Emergency response",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "BC",
    label: "Lower Mainland & beyond",
    inverse: true
  }))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "What we value"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(26px,3.5vw,42px)',
      margin: '12px 0 32px'
    }
  }, "How we run every job"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 22
    }
  }, [['shield-check', 'Safety first', 'WCB / CSA-certified crews and rigorous site procedures on every project.'], ['ruler', 'Engineering rigour', 'We diagnose the source and specify the right method — not a one-size guess.'], ['handshake', 'Straight talk', 'Clear scope, fair pricing, and documented results you can hand to council.']].map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      borderTop: '4px solid var(--yellow-500)',
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--blue-700)',
      marginBottom: 12
    }
  }, Ic(ic, 28)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      margin: '0 0 8px'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-body)',
      fontSize: 15.5,
      margin: 0
    }
  }, d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    icon: Ic('file-text', 20),
    onClick: () => onNav('Contact')
  }, "Request a site assessment"))));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactScreen.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Card,
  Eyebrow,
  Input,
  Stat
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function ContactScreen() {
  const Ic = window.Ic;
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    org: '',
    site: '',
    message: ''
  });
  const set = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const services = window.FBG.services.map(s => s.name);
  const [service, setService] = React.useState(services[0]);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-900)',
      borderBottom: '3px solid var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "Contact"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(36px, 5vw, 64px)',
      margin: '14px 0 14px'
    }
  }, "Get in touch about your project"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-100)',
      fontSize: 19,
      maxWidth: 620,
      margin: 0
    }
  }, "Tell us what you're dealing with. For active leaks, call our 24/7 line and a specialist will respond."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: 'clamp(48px, 6vw, 88px) clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 'clamp(32px, 5vw, 64px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "lg",
    elevation: "md"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '40px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--success-600)',
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 16
    }
  }, Ic('check-circle-2', 56)), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 30,
      margin: '0 0 10px'
    }
  }, "Request received"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-body)',
      fontSize: 16,
      maxWidth: 420,
      margin: '0 auto 22px'
    }
  }, "Thanks, ", form.name || 'there', ". A grouting specialist will reply within one business day."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => {
      setSent(false);
      setForm({
        name: '',
        email: '',
        org: '',
        site: '',
        message: ''
      });
    }
  }, "Submit another")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      margin: '0 0 6px'
    }
  }, "Request a quote"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 14.5,
      margin: '0 0 22px'
    }
  }, "Fields marked ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--danger-600)'
    }
  }, "*"), " are required."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    required: true,
    value: form.name,
    onChange: set('name'),
    placeholder: "Jane Doe"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Organization",
    value: form.org,
    onChange: set('org'),
    placeholder: "City / company / strata"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email address",
    type: "email",
    required: true,
    value: form.email,
    onChange: set('email'),
    icon: Ic('mail', 16),
    placeholder: "you@org.ca"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Site location",
    value: form.site,
    onChange: set('site'),
    icon: Ic('map-pin', 16),
    placeholder: "City / address"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      display: 'block',
      marginBottom: 6
    }
  }, "Service needed"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, services.map(s => {
    const active = service === s;
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: s,
      onClick: () => setService(s),
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 13.5,
        fontWeight: 600,
        padding: '8px 12px',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        border: active ? '1.5px solid var(--blue-700)' : '1.5px solid var(--border-strong)',
        background: active ? 'var(--blue-50)' : 'var(--white)',
        color: active ? 'var(--blue-900)' : 'var(--text-body)'
      }
    }, s);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "msg",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      display: 'block',
      marginBottom: 6
    }
  }, "What are you dealing with? ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--danger-600)'
    }
  }, "*")), /*#__PURE__*/React.createElement("textarea", {
    id: "msg",
    required: true,
    value: form.message,
    onChange: set('message'),
    rows: 5,
    placeholder: "Describe the leak, structure, and any deadlines\u2026",
    style: {
      width: '100%',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-strong)',
      padding: 12,
      border: '1.5px solid var(--border-strong)',
      borderRadius: 'var(--radius-sm)',
      resize: 'vertical',
      outline: 'none',
      boxSizing: 'border-box'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "accent",
    size: "lg",
    icon: Ic('send', 18)
  }, "Send request"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, "We reply within one business day.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--blue-950)',
      color: 'var(--white)',
      borderRadius: 'var(--radius-md)',
      padding: 28,
      borderTop: '4px solid var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      textTransform: 'uppercase',
      letterSpacing: '.12em',
      color: 'var(--yellow-500)',
      marginBottom: 16
    }
  }, "// Emergency line"), /*#__PURE__*/React.createElement("a", {
    href: "tel:6049409177",
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 38,
      color: 'var(--white)',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12
    }
  }, Ic('phone', 30), " 604 940 9177"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-200)',
      fontSize: 15,
      marginTop: 12
    }
  }, "Available 24/7 for active water-ingress emergencies.")), /*#__PURE__*/React.createElement(Card, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, [['mail', 'grouting@fbdiving.com'], ['printer', '604 940 9197'], ['map-pin', '25189 Dewdney Trunk Rd, Maple Ridge, BC'], ['clock', 'Mon–Fri 7:00–17:00 · 24/7 on call']].map(([ic, v]) => /*#__PURE__*/React.createElement("div", {
    key: v,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      fontSize: 15,
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--blue-700)',
      flex: 'none',
      marginTop: 1
    }
  }, Ic(ic, 18)), v))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      paddingTop: 16,
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    status: "success",
    size: "sm",
    icon: Ic('shield-check', 13)
  }, "WCB / CSA"), /*#__PURE__*/React.createElement(Badge, {
    status: "neutral",
    size: "sm"
  }, "Est. 1969"), /*#__PURE__*/React.createElement(Badge, {
    status: "accent",
    size: "sm"
  }, "24/7")))))));
}
Object.assign(window, {
  ContactScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Card,
  Eyebrow,
  Stat
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function Ic(n, sz = 18) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: sz,
      height: sz
    }
  });
}
function SectionWrap({
  children,
  bg = 'var(--surface-page)',
  pad = 'clamp(56px, 7vw, 104px)'
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: bg,
      padding: `${pad} clamp(16px, 4vw, 48px)`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto'
    }
  }, children));
}
function HomeScreen({
  onNav
}) {
  const services = window.FBG.services;
  const img = window.FBG.img;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--blue-950)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.hero,
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      opacity: 0.55
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--scrim-hero)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(64px, 9vw, 128px) clamp(16px, 4vw, 48px) clamp(48px, 6vw, 88px)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "Water ingress control \xB7 injection grouting"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(44px, 7vw, 88px)',
      margin: '16px 0 0',
      maxWidth: 16 + 'ch',
      lineHeight: .95
    }
  }, "Water stops", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--yellow-500)'
    }
  }, "here.")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-100)',
      fontSize: 'clamp(17px, 2vw, 21px)',
      maxWidth: 560,
      margin: '24px 0 0',
      lineHeight: 1.5
    }
  }, "Polyurethane and acrylic injection that seals active leaks in sewers, pipes, and foundations \u2014 under pressure, with minimal disruption to your site."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 36,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    icon: Ic('file-text', 20),
    onClick: () => onNav('Contact')
  }, "Request a site assessment"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    onClick: () => onNav('Services'),
    style: {
      color: 'var(--white)',
      borderColor: 'var(--white)'
    }
  }, "View our services"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'rgba(12,34,55,0.72)',
      borderTop: '1px solid var(--blue-800)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: '22px clamp(16px, 4vw, 48px)',
      display: 'flex',
      gap: 'clamp(24px, 5vw, 72px)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "55+",
    label: "Years of experience",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "24/7",
    label: "Emergency call-out",
    accent: true,
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "762mm",
    label: "Min. pipe ID inspected",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "WCB",
    label: "CSA-certified crews",
    inverse: true
  })))), /*#__PURE__*/React.createElement(SectionWrap, {
    pad: "clamp(48px, 6vw, 88px)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 'clamp(32px, 5vw, 72px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "A new division of Fraser Burrard Diving"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(30px, 4vw, 46px)',
      margin: '14px 0 18px'
    }
  }, "An engineering approach to every leak."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--text-body)',
      maxWidth: 560
    }
  }, "Since 1969, Fraser Burrard has brought engineering rigour to difficult underwater and below-grade work. Our grouting division applies that same discipline to water ingress \u2014 we diagnose the source, specify the right resin, and document the fix."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 22,
      flexWrap: 'wrap'
    }
  }, window.FBG.audiences.map(a => /*#__PURE__*/React.createElement(Badge, {
    key: a,
    status: "brand"
  }, a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--blue-900)',
      borderTop: '4px solid var(--yellow-500)',
      borderRadius: 'var(--radius-md)',
      padding: 'clamp(24px, 3vw, 36px)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--yellow-500)',
      marginBottom: 18
    }
  }, "// Why Fraser Burrard"), [['shield-check', 'Certified & insured', 'WCB / CSA compliant crews on every site.'], ['gauge', 'Fast response', 'Emergency leak control, on call around the clock.'], ['clipboard-check', 'Documented results', 'CCTV and reporting accompany every job.'], ['leaf', 'Eco-conscious', 'Low-impact methods that protect the surrounding ground.']].map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 14,
      padding: '12px 0',
      borderBottom: '1px solid var(--blue-800)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--yellow-500)',
      flex: 'none',
      marginTop: 2
    }
  }, Ic(ic, 22)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      textTransform: 'uppercase',
      fontSize: 17
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--blue-200)',
      fontSize: 14.5
    }
  }, d))))))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 16,
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "What we seal"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(30px, 4vw, 46px)',
      margin: '12px 0 0'
    }
  }, "Injection grouting services")), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconRight: true,
    icon: Ic('arrow-right'),
    onClick: () => onNav('Services')
  }, "All services")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20
    }
  }, services.slice(0, 6).map((s, i) => /*#__PURE__*/React.createElement(Card, {
    key: s.name,
    eyebrow: `0${i + 1}`,
    title: s.name,
    accentBar: i === 0 ? 'top' : 'none',
    interactive: true,
    footer: /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      iconRight: true,
      icon: Ic('arrow-right', 16),
      size: "sm",
      onClick: () => onNav('Services')
    }, "Details")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--blue-700)',
      marginBottom: 12
    }
  }, Ic(s.icon, 26)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 14px',
      fontSize: 14.5,
      color: 'var(--text-body)'
    }
  }, s.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, s.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    status: "neutral",
    size: "sm"
  }, t))))))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--blue-900)"
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "How we work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(28px, 4vw, 44px)',
      margin: '12px 0 40px'
    }
  }, "Four steps from leak to documented fix"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 24
    }
  }, [['search', 'Assess', 'Site visit, CCTV, and source diagnosis.'], [' clipboard-pen'.trim(), 'Specify', 'The right resin and pressure for the conditions.'], ['syringe', 'Inject', 'Sealing under pressure, with live verification.'], ['file-check', 'Document', 'Report, footage, and warranty on completion.']].map(([ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      borderTop: '3px solid var(--yellow-500)',
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--blue-200)'
    }
  }, "0", i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--yellow-500)',
      margin: '10px 0'
    }
  }, Ic(ic, 26)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      textTransform: 'uppercase',
      fontSize: 22,
      color: 'var(--white)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-200)',
      fontSize: 14.5,
      margin: '8px 0 0'
    }
  }, d))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(40px, 5vw, 72px) clamp(16px, 4vw, 48px)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--blue-950)',
      fontSize: 'clamp(28px, 4vw, 44px)',
      margin: 0
    }
  }, "Have an active leak?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-900)',
      fontSize: 18,
      margin: '8px 0 0',
      fontWeight: 500
    }
  }, "Talk to a grouting specialist about your site today.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: Ic('phone', 20)
  }, "604 940 9177"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: () => onNav('Contact'),
    style: {
      background: 'var(--blue-950)',
      borderColor: 'var(--blue-950)',
      color: 'var(--white)'
    }
  }, "Request a quote")))));
}
Object.assign(window, {
  HomeScreen,
  SectionWrap,
  Ic
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProjectScreen.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Card,
  Eyebrow,
  Stat
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function ProjectScreen({
  onNav
}) {
  const img = window.FBG.img;
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;
  const projects = [{
    name: 'Sanitary Trunk Main — Maple Ridge',
    tag: 'Municipal',
    meta: 'Sewer & storm mains',
    icon: 'waves',
    photo: img.hero
  }, {
    name: 'Parkade Foundation — Burnaby',
    tag: 'Property Mgmt',
    meta: 'Foundation waterproofing',
    icon: 'building-2',
    photo: img.foam
  }, {
    name: 'Reservoir Chamber — Coquitlam',
    tag: 'Municipal',
    meta: 'Manhole & chamber rehab',
    icon: 'circle-dot',
    photo: img.vault
  }, {
    name: 'Elevator Pit — Strata, Vancouver',
    tag: 'Strata',
    meta: 'Sumps & elevator pits',
    icon: 'arrow-down-to-line',
    photo: img.floor
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--blue-950)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.equipment,
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      opacity: 0.45
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--scrim-hero)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(56px, 7vw, 96px) clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    status: "accent",
    tone: "solid"
  }, "Featured project"), /*#__PURE__*/React.createElement(Badge, {
    status: "brand",
    tone: "solid"
  }, "Municipal")), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(34px, 5vw, 60px)',
      margin: '0 0 24px',
      maxWidth: '20ch',
      lineHeight: 1.06
    }
  }, "Trunk main infiltration sealed under live flow"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-100)',
      fontSize: 18,
      maxWidth: 560,
      margin: 0
    }
  }, "762mm sanitary main with chronic groundwater infiltration at multiple joints \u2014 sealed in three shifts with zero excavation and no service interruption."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-900)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: '26px clamp(16px, 4vw, 48px)',
      display: 'flex',
      gap: 'clamp(24px,5vw,72px)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "762mm",
    label: "Pipe ID",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "14",
    label: "Joints sealed",
    accent: true,
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "3",
    label: "Shifts on site",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "0",
    label: "Excavation",
    inverse: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "100%",
    label: "CCTV verified",
    inverse: true
  }))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 'clamp(32px, 5vw, 64px)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Scope of work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(26px, 3.5vw, 40px)',
      margin: '12px 0 18px'
    }
  }, "The challenge"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-body)'
    }
  }, "Persistent inflow and infiltration was overloading the municipal treatment system during wet-weather events. Conventional dig-and-replace would have closed a major arterial road for weeks. The municipality needed the leaks stopped fast, with proof of result."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(26px, 3.5vw, 40px)',
      margin: '32px 0 18px'
    }
  }, "Our approach"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, ['CCTV survey to locate and rank every active defect.', 'Hydrophobic polyurethane injected at each joint under pressure.', 'Live verification pass confirming each seal before moving on.', 'Final CCTV footage and a defect-by-defect completion report.'].map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--success-600)',
      flex: 'none',
      marginTop: 2
    }
  }, Ic('check-circle-2', 20)), t))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      borderLeft: '4px solid var(--yellow-500)',
      paddingLeft: 20
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(20px,2.5vw,28px)',
      color: 'var(--text-strong)',
      textTransform: 'uppercase',
      lineHeight: 1.15,
      margin: 0
    }
  }, "\"They stopped the water without closing the road. We had the report in hand the same week.\""), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 10,
      textTransform: 'uppercase',
      letterSpacing: '.06em'
    }
  }, "\u2014 Public Works Director"))), /*#__PURE__*/React.createElement("aside", null, /*#__PURE__*/React.createElement(Card, {
    padding: "lg",
    accentBar: "top"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      textTransform: 'uppercase',
      letterSpacing: '.1em',
      color: 'var(--text-muted)',
      marginBottom: 14
    }
  }, "Project details"), [['Client', 'Municipality, Lower Mainland'], ['Sector', 'Public works'], ['Service', 'Sewer & storm mains'], ['Method', 'PU joint injection'], ['Duration', '3 shifts']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 12,
      padding: '10px 0',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-strong)',
      fontSize: 14,
      fontWeight: 600,
      textAlign: 'right'
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    fullWidth: true,
    icon: Ic('file-text', 18),
    onClick: () => onNav('Contact')
  }, "Discuss a similar job")))))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--surface-page)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 28,
      flexWrap: 'wrap',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Recent work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(26px,3.5vw,40px)',
      margin: '12px 0 0'
    }
  }, "More projects"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 18
    }
  }, projects.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.name,
    interactive: true,
    padding: "md",
    style: {
      padding: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 150,
      background: 'var(--blue-950)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p.photo,
    alt: p.name,
    loading: "lazy",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 12,
      top: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    status: "brand",
    tone: "solid",
    size: "sm"
  }, p.tag))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--blue-700)',
      marginBottom: 10
    }
  }, Ic(p.icon, 24)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 19,
      margin: '0 0 6px'
    }
  }, p.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-muted)',
      margin: 0,
      textTransform: 'uppercase',
      letterSpacing: '.04em'
    }
  }, p.meta)))))));
}
Object.assign(window, {
  ProjectScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProjectScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServicesScreen.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Card,
  Eyebrow,
  Stat
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function ServicesScreen({
  onNav
}) {
  const services = window.FBG.services;
  const img = window.FBG.img;
  const Ic = window.Ic;
  const SectionWrap = window.SectionWrap;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-900)',
      borderBottom: '3px solid var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "Services"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(36px, 5vw, 64px)',
      margin: '14px 0 16px'
    }
  }, "Injection grouting, end to end"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--blue-100)',
      fontSize: 19,
      maxWidth: 640,
      margin: 0
    }
  }, "We seal active water ingress at the source \u2014 in sewers and pipes, below-grade foundations, sumps, and structures. Every method is matched to the conditions and verified on completion."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--blue-950)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: '20px clamp(16px, 4vw, 48px)',
      display: 'flex',
      gap: 'clamp(20px,4vw,56px)',
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      textTransform: 'uppercase',
      letterSpacing: '.14em',
      color: 'var(--yellow-500)'
    }
  }, "// Injection resins"), ['DE NEEF\u00AE CUT', 'DE NEEF\u00AE SLV', 'DE NEEF\u00AE CFL', 'Hydrophobic / hydrophilic PU'].map(m => /*#__PURE__*/React.createElement("span", {
    key: m,
    style: {
      color: 'var(--blue-100)',
      fontSize: 15,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 15,
      height: 15,
      color: 'var(--yellow-500)'
    }
  }), m)))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--white)",
    pad: "clamp(40px, 5vw, 72px)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, services.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    style: {
      display: 'grid',
      gridTemplateColumns: '64px 1fr auto',
      gap: 24,
      alignItems: 'center',
      padding: '26px 0',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 'var(--radius-md)',
      background: 'var(--blue-50)',
      border: '1px solid var(--blue-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--blue-700)'
    }
  }, Ic(s.icon, 30)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 24
    }
  }, s.name), s.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    status: "accent",
    size: "sm"
  }, t))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '6px 0 0',
      color: 'var(--text-body)',
      fontSize: 15.5,
      maxWidth: 720
    }
  }, s.blurb)), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconRight: true,
    icon: Ic('arrow-right', 16),
    onClick: () => onNav('Contact')
  }, "Enquire"))))), /*#__PURE__*/React.createElement(SectionWrap, {
    bg: "var(--surface-page)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'clamp(28px, 4vw, 56px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      minHeight: 320
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.wall,
    alt: "Wall crack injection from the inside face",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Trenchless by default"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px, 3.5vw, 42px)',
      margin: '12px 0 16px'
    }
  }, "Sealed from the inside \u2014 no dig, no shutdown"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-body)',
      maxWidth: 540
    }
  }, "Most leaks can be stopped without excavation. We inject resin directly at the defect, expanding to fill the void and cure into a permanent, flexible seal \u2014 often while the line stays in service."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40,
      marginTop: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "0",
    label: "Excavation required",
    sublabel: "On most repairs"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "< 24h",
    label: "Typical turnaround",
    sublabel: "For single-point leaks"
  }))))), /*#__PURE__*/React.createElement("section", {
    id: "marine",
    style: {
      background: 'var(--blue-950)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(48px, 6vw, 88px) clamp(16px, 4vw, 48px)',
      display: 'grid',
      gridTemplateColumns: '1fr 1.1fr',
      gap: 'clamp(28px, 4vw, 56px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      minHeight: 380,
      borderTop: '4px solid var(--yellow-500)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.marineDiver,
    alt: "Fraser Burrard diver suiting up for an underwater grouting job",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      minHeight: 380
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img.marineWeld,
    alt: "Waterfront steel and seawall work over the river",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--yellow-500)"
  }, "Marine & underwater grouting"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--white)',
      fontSize: 'clamp(28px, 3.8vw, 46px)',
      margin: '12px 0 16px'
    }
  }, "Where grouting meets the waterline"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--blue-100)',
      maxWidth: 560
    }
  }, "Our grouting division is backed by Fraser Burrard Diving\u2019s commercial dive teams \u2014 over 50 years of work in strong current, zero visibility, and cold water to depths past 50 metres. That reach lets us seal what land-based crews can\u2019t: seawalls and abutments, intake and outfall structures, dam faces, and submerged joints and penetrations."), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: '18px 0 0',
      padding: 0,
      listStyle: 'none',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px 24px'
    }
  }, ['Seawalls & abutments', 'Intakes & outfalls', 'Dam faces & spillways', 'Submerged joints'].map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      fontSize: 15.5,
      color: 'var(--blue-100)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "anchor",
    style: {
      width: 16,
      height: 16,
      color: 'var(--yellow-500)',
      flex: 'none'
    }
  }), t))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    icon: Ic('file-text', 18),
    onClick: () => onNav('Contact')
  }, "Discuss a marine project"))))));
}
Object.assign(window, {
  ServicesScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServicesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteFooter.jsx
try { (() => {
/* global React */
function SiteFooter({
  onNav
}) {
  const Ic = n => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: 16,
      height: 16
    }
  });
  const col = {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  };
  const head = {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: '.16em',
    color: 'var(--yellow-500)',
    marginBottom: 6
  };
  const link = {
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    color: 'var(--blue-100)',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    padding: 0,
    cursor: 'pointer'
  };
  const line = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    color: 'var(--blue-100)',
    fontSize: 15,
    whiteSpace: 'nowrap'
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--blue-950)',
      color: 'var(--blue-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      background: 'var(--hazard-stripe)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1320,
      margin: '0 auto',
      padding: 'clamp(40px, 6vw, 72px) clamp(16px, 4vw, 48px)',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-grouting-reversed.png",
    alt: "Fraser Burrard Grouting",
    style: {
      height: 64,
      marginBottom: 18
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 320,
      color: 'var(--blue-200)',
      fontSize: 15,
      margin: 0,
      lineHeight: 1.6
    }
  }, "A division of Fraser Burrard Diving Ltd. Engineered water-ingress solutions for municipalities, property managers, and civil contractors across British Columbia."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '.08em',
      color: 'var(--blue-300, #B6D2EC)',
      border: '1px solid var(--blue-700)',
      padding: '4px 8px',
      borderRadius: 2
    }
  }, "WCB / CSA"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '.08em',
      color: 'var(--blue-300, #B6D2EC)',
      border: '1px solid var(--blue-700)',
      padding: '4px 8px',
      borderRadius: 2
    }
  }, "Est. 1969"))), /*#__PURE__*/React.createElement("div", {
    style: col
  }, /*#__PURE__*/React.createElement("div", {
    style: head
  }, "Navigate"), ['Home', 'Services', 'Projects', 'About', 'Contact'].map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    style: link,
    onClick: () => onNav(l)
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: col
  }, /*#__PURE__*/React.createElement("div", {
    style: head
  }, "Get in touch"), /*#__PURE__*/React.createElement("span", {
    style: line
  }, Ic('phone'), " 604 940 9177"), /*#__PURE__*/React.createElement("span", {
    style: line
  }, Ic('printer'), " 604 940 9197"), /*#__PURE__*/React.createElement("span", {
    style: line
  }, Ic('mail'), " grouting@fbdiving.com"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...line,
      alignItems: 'flex-start'
    }
  }, Ic('map-pin'), " 25189 Dewdney Trunk Rd,", /*#__PURE__*/React.createElement("br", null), "Maple Ridge, BC V4R 1X6"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--blue-800)',
      padding: '18px clamp(16px, 4vw, 48px)',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--blue-300, #6FA8DC)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " Fraser Burrard Grouting \xB7 A Fraser Burrard Diving Ltd. division"), /*#__PURE__*/React.createElement("span", null, "Experience that counts.")));
}
Object.assign(window, {
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteHeader.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge
} = window.FraserBurrardGroutingDesignSystem_bb8d02;
function SiteHeader({
  current,
  onNav
}) {
  const links = ['Home', 'Services', 'Projects', 'About', 'Contact'];
  const Ic = n => /*#__PURE__*/React.createElement("i", {
    "data-lucide": n,
    style: {
      width: 16,
      height: 16
    }
  });
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--blue-950)',
      color: 'var(--blue-200)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '.04em',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '7px clamp(16px, 4vw, 48px)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, Ic('map-pin'), " Maple Ridge, BC \xB7 Serving the Lower Mainland"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--yellow-500)'
    }
  }, Ic('phone'), " 604 940 9177"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--blue-900)',
      borderBottom: '3px solid var(--yellow-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 clamp(16px, 4vw, 48px)',
      height: 76
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNav('Home'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-grouting-reversed.png",
    alt: "Fraser Burrard Grouting",
    style: {
      height: 46
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      textTransform: 'uppercase',
      color: 'var(--white)',
      lineHeight: .95,
      fontSize: 18,
      letterSpacing: '.01em',
      textAlign: 'left'
    }
  }, "Fraser Burrard", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--yellow-500)'
    }
  }, "Grouting"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, links.map(l => {
    const active = current === l;
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      onClick: () => onNav(l),
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        textTransform: 'uppercase',
        fontSize: 15,
        letterSpacing: '.05em',
        color: active ? 'var(--yellow-500)' : 'var(--blue-100)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '8px 14px',
        borderBottom: active ? '2px solid var(--yellow-500)' : '2px solid transparent'
      }
    }, l);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    icon: Ic('file-text'),
    onClick: () => onNav('Contact')
  }, "Request a quote")))));
}
Object.assign(window, {
  SiteHeader
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Fraser Burrard Grouting — shared content for the website UI kit */
window.FBG = window.FBG || {};
window.FBG.services = [{
  icon: 'waves',
  name: 'Sewer & Storm Mains',
  blurb: 'Chemical grout injection seals infiltration at joints, laterals, and cracks in live mains — no excavation, minimal flow disruption.',
  tags: ['Trenchless', 'Live-flow']
}, {
  icon: 'building-2',
  name: 'Foundation Waterproofing',
  blurb: 'Negative-side polyurethane injection stops active leaks through cracks and cold joints in below-grade walls and slabs.',
  tags: ['Below-grade', 'PU resin']
}, {
  icon: 'arrow-down-to-line',
  name: 'Sumps & Elevator Pits',
  blurb: 'Permanent water cut-off for pits, mechanical rooms, and reservoirs where standing water threatens equipment.',
  tags: ['Acrylate', 'Sealing']
}, {
  icon: 'circle-dot',
  name: 'Manhole & Chamber Rehab',
  blurb: 'Seal leaking structures, benches, and pipe penetrations to restore watertight integrity and stop I&I.',
  tags: ['Rehab', 'I&I control']
}, {
  icon: 'git-merge',
  name: 'Pipe Joint & Lateral Sealing',
  blurb: 'Test-and-seal joint grouting for pressurized and gravity pipe, with CCTV verification on every pass.',
  tags: ['CCTV-verified']
}, {
  icon: 'layers',
  name: 'Curtain & Permeation Grouting',
  blurb: 'Soil stabilization and water cut-off curtains injected behind structures and around penetrations.',
  tags: ['Geotechnical']
}, {
  icon: 'anchor',
  name: 'Marine & Underwater Grouting',
  blurb: 'Backed by Fraser Burrard\u2019s commercial dive teams \u2014 sealing seawalls, intakes, outfalls, and submerged structures from the waterline down.',
  tags: ['Dive-supported', 'Waterfront']
}];
window.FBG.audiences = ['Municipal Public Works', 'City Engineers', 'Property Managers', 'Strata Councils', 'Civil GCs', 'Site Superintendents'];

/* Real Fraser Burrard Grouting project photography (compressed to web-ready WebP). */
window.FBG.img = {
  hero: '../../assets/photos/hero-crack-injection.webp',
  // wall crack injection, action
  equipment: '../../assets/photos/equipment-cart.webp',
  // Graco pump rig + containment
  wall: '../../assets/photos/wall-injection.webp',
  // scaffold wall injection
  floor: '../../assets/photos/floor-injection.webp',
  // parkade floor / slab injection
  marineDiver: '../../assets/photos/marine-diver.webp',
  // diver suiting up, night marine job
  marineWeld: '../../assets/photos/marine-welding.webp',
  // waterfront steel welding over river
  foam: '../../assets/photos/foam-injection.webp',
  // PU foam curing through shoring
  vault: '../../assets/photos/vault-injection.webp' // interior vault ceiling/wall injection
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Stat = __ds_scope.Stat;

})();
