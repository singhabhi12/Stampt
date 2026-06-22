/* @ds-bundle: {"format":3,"namespace":"StamptDesignSystem_9ce478","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"PerforatedDivider","sourcePath":"components/core/PerforatedDivider.jsx"},{"name":"StampCard","sourcePath":"components/core/StampCard.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"33717957a17c","components/core/Button.jsx":"ebb7d27fb4dd","components/core/Input.jsx":"d9b195e50456","components/core/PerforatedDivider.jsx":"b7a174c7ad6b","components/core/StampCard.jsx":"3e97e39ee09c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.StamptDesignSystem_9ce478 = window.StamptDesignSystem_9ce478 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
/**
 * Badge — small label for categories, statuses, and stamp counts.
 * Ink-family variants map to the four Stampt color families.
 */
function Badge({
  label = '',
  variant = 'default',
  size = 'md',
  dot = false
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-stamp)',
    borderRadius: 'var(--radius-xs)',
    border: '1px solid transparent',
    whiteSpace: 'nowrap'
  };
  const sizes = {
    sm: {
      fontSize: 'var(--text-2xs)',
      padding: '3px 8px'
    },
    md: {
      fontSize: 'var(--text-xs)',
      padding: '4px 10px'
    },
    lg: {
      fontSize: 'var(--text-sm)',
      padding: '6px 13px'
    }
  };
  const variants = {
    default: {
      background: 'var(--color-base-deep)',
      color: 'var(--color-ink-muted)',
      border: '1px solid var(--color-border)'
    },
    forest: {
      background: 'rgba(27,67,50,0.10)',
      color: 'var(--color-forest-1)',
      border: '1px solid rgba(27,67,50,0.25)'
    },
    terra: {
      background: 'rgba(181,72,30,0.10)',
      color: 'var(--color-terra-1)',
      border: '1px solid rgba(181,72,30,0.25)'
    },
    indigo: {
      background: 'rgba(28,43,74,0.10)',
      color: 'var(--color-indigo-1)',
      border: '1px solid rgba(28,43,74,0.25)'
    },
    sepia: {
      background: 'rgba(92,69,48,0.10)',
      color: 'var(--color-sepia-1)',
      border: '1px solid rgba(92,69,48,0.25)'
    },
    ink: {
      background: 'var(--color-ink)',
      color: 'var(--color-base)',
      border: '1px solid var(--color-ink)'
    }
  };
  const dotEl = dot ? React.createElement('span', {
    style: {
      width: '5px',
      height: '5px',
      borderRadius: '50%',
      background: 'currentColor',
      flexShrink: 0
    }
  }) : null;
  return React.createElement('span', {
    style: {
      ...base,
      ...(sizes[size] || sizes.md),
      ...(variants[variant] || variants.default)
    }
  }, dotEl, label);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
/**
 * Button — primary interactive control for Stampt.
 * Feels pressed or stamped, not flat. Variants: primary, secondary, ghost,
 * forest, terra, indigo, sepia.
 */
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  onClick,
  children,
  type = 'button'
}) {
  const [pressed, setPressed] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-wider)',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.38 : 1,
    transition: 'transform var(--duration-fast) var(--ease-stamp), box-shadow var(--duration-fast) var(--ease-stamp), background var(--duration-base) var(--ease-stamp)',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    textDecoration: 'none',
    position: 'relative',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : 'auto',
    boxSizing: 'border-box'
  };
  const sizes = {
    sm: {
      fontSize: 'var(--text-xs)',
      padding: '9px 18px',
      lineHeight: 1
    },
    md: {
      fontSize: 'var(--text-sm)',
      padding: '12px 24px',
      lineHeight: 1
    },
    lg: {
      fontSize: 'var(--text-base)',
      padding: '15px 30px',
      lineHeight: 1
    }
  };
  const colorMap = {
    primary: {
      bg: 'var(--color-ink)',
      fg: 'var(--color-base)',
      shadowColor: 'rgba(28,24,16,0.55)'
    },
    forest: {
      bg: 'var(--color-forest-1)',
      fg: '#F7F2E9',
      shadowColor: 'rgba(27,67,50,0.55)'
    },
    terra: {
      bg: 'var(--color-terra-1)',
      fg: '#F7F2E9',
      shadowColor: 'rgba(181,72,30,0.55)'
    },
    indigo: {
      bg: 'var(--color-indigo-1)',
      fg: '#F7F2E9',
      shadowColor: 'rgba(28,43,74,0.55)'
    },
    sepia: {
      bg: 'var(--color-sepia-1)',
      fg: '#F7F2E9',
      shadowColor: 'rgba(92,69,48,0.55)'
    }
  };
  const filled = colorMap[variant];
  const variantStyle = filled ? {
    background: filled.bg,
    color: filled.fg,
    border: `2px solid ${filled.bg}`,
    boxShadow: pressed ? 'none' : `0 3px 0 ${filled.shadowColor}`,
    transform: pressed ? 'translateY(3px)' : 'translateY(0)'
  } : variant === 'secondary' ? {
    background: hovered ? 'rgba(28,24,16,0.05)' : 'transparent',
    color: 'var(--color-ink)',
    border: '1.5px solid var(--color-ink)',
    boxShadow: pressed ? 'var(--shadow-pressed)' : 'none',
    transform: pressed ? 'translateY(1px)' : 'translateY(0)'
  } : {
    /* ghost */
    background: hovered ? 'rgba(28,24,16,0.04)' : 'transparent',
    color: 'var(--color-ink)',
    border: '1.5px solid transparent',
    textTransform: 'none',
    letterSpacing: 'var(--tracking-wide)',
    fontWeight: 400,
    boxShadow: 'none',
    transform: 'translateY(0)'
  };
  return React.createElement('button', {
    type,
    disabled,
    style: {
      ...base,
      ...(sizes[size] || sizes.md),
      ...variantStyle
    },
    onClick: disabled ? undefined : onClick,
    onMouseDown: () => !disabled && setPressed(true),
    onMouseUp: () => setPressed(false),
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => {
      setPressed(false);
      setHovered(false);
    },
    onTouchStart: () => !disabled && setPressed(true),
    onTouchEnd: () => setPressed(false)
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
/**
 * Input — text field with optional label and hint text.
 * Feels like filling in a museum acquisition form.
 */
function Input({
  label,
  hint,
  error,
  placeholder = '',
  value,
  onChange,
  type = 'text',
  disabled = false,
  id
}) {
  const [focused, setFocused] = React.useState(false);
  const fieldId = id || `input-${Math.random().toString(36).slice(2, 7)}`;
  const wrapStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-2)',
    fontFamily: 'var(--font-body)'
  };
  const labelStyle = {
    fontSize: 'var(--text-xs)',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-wider)',
    color: error ? 'var(--color-terra-1)' : 'var(--color-ink-muted)'
  };
  const inputStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-base)',
    color: 'var(--color-ink)',
    background: disabled ? 'rgba(28,24,16,0.04)' : 'var(--color-base)',
    border: `1.5px solid ${error ? 'var(--color-terra-1)' : focused ? 'var(--color-ink)' : 'var(--color-border)'}`,
    borderRadius: 'var(--radius-sm)',
    padding: '11px 14px',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'border-color var(--duration-base) var(--ease-stamp)',
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? 'not-allowed' : 'text'
  };
  const hintStyle = {
    fontSize: 'var(--text-xs)',
    color: error ? 'var(--color-terra-1)' : 'var(--color-ink-faint)',
    lineHeight: 'var(--leading-snug)'
  };
  return React.createElement('div', {
    style: wrapStyle
  }, label && React.createElement('label', {
    htmlFor: fieldId,
    style: labelStyle
  }, label), React.createElement('input', {
    id: fieldId,
    type,
    placeholder,
    value,
    onChange,
    disabled,
    style: inputStyle,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false)
  }), (hint || error) && React.createElement('span', {
    style: hintStyle
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/PerforatedDivider.jsx
try { (() => {
/**
 * PerforatedDivider — horizontal strip with stamp-perforation holes along
 * both edges. Used as a section separator and decorative motif.
 */
function PerforatedDivider({
  color = 'var(--color-base-deep)',
  holeColor = 'var(--color-base)',
  height = 24,
  holeRadius = 5,
  holeSpacing = 16,
  label
}) {
  /* The divider uses the "background circle overlay" trick:
     page-colored circles are painted over the strip edges to simulate perf holes.
     Works perfectly on a solid-color page background. */
  const stripStyle = {
    position: 'relative',
    height: `${height}px`,
    background: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible'
  };

  /* Shared edge overlay style */
  const edgeStyle = position => ({
    position: 'absolute',
    [position]: `-${holeRadius}px`,
    left: 0,
    right: 0,
    height: `${holeRadius * 2}px`,
    backgroundImage: `radial-gradient(circle at 50% 50%, ${holeColor} ${holeRadius - 0.5}px, transparent ${holeRadius}px)`,
    backgroundSize: `${holeSpacing}px ${holeRadius * 2}px`,
    backgroundPosition: `${holeSpacing / 2}px 50%`,
    backgroundRepeat: 'repeat-x',
    pointerEvents: 'none',
    zIndex: 1
  });
  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-xs)',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-stamp)',
    color: 'var(--color-ink-faint)',
    position: 'relative',
    zIndex: 2
  };
  return React.createElement('div', {
    style: stripStyle
  }, React.createElement('div', {
    style: edgeStyle('top')
  }), label && React.createElement('span', {
    style: labelStyle
  }, label), React.createElement('div', {
    style: edgeStyle('bottom')
  }));
}
Object.assign(__ds_scope, { PerforatedDivider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PerforatedDivider.jsx", error: String((e && e.message) || e) }); }

// components/core/StampCard.jsx
try { (() => {
/**
 * StampCard — displays a generated stamp with perforated edges.
 * The paper background shows through the perf holes.
 * Pass `inkColor` to match the stamp's ink family.
 */
function StampCard({
  inkColor = 'var(--color-terra-1)',
  label = 'Untitled',
  series = 'Archive Series',
  denomination = '1',
  country = 'STAMPT',
  date = '',
  width = 220,
  children,
  onClick
}) {
  const [hovered, setHovered] = React.useState(false);

  /* Perforation geometry */
  const r = 5; /* hole radius, px */
  const gap = 16; /* center-to-center spacing, px */

  const perfMask = [`radial-gradient(circle at 50% 0,   transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 0    / ${gap}px ${r * 2}px repeat-x`, `radial-gradient(circle at 50% 100%,transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 100% / ${gap}px ${r * 2}px repeat-x`, `radial-gradient(circle at 0   50%, transparent calc(${r}px - 0.5px), #000 ${r}px) 0    calc(${gap}px / 2) / ${r * 2}px ${gap}px repeat-y`, `radial-gradient(circle at 100% 50%,transparent calc(${r}px - 0.5px), #000 ${r}px) 100% calc(${gap}px / 2) / ${r * 2}px ${gap}px repeat-y`, `linear-gradient(#000, #000) ${r}px ${r}px / calc(100% - ${r * 2}px) calc(100% - ${r * 2}px) no-repeat`].join(', ');
  const outer = {
    display: 'inline-flex',
    flexDirection: 'column',
    width: `${width}px`,
    cursor: onClick ? 'pointer' : 'default',
    transform: hovered && onClick ? 'translateY(-2px)' : 'none',
    transition: 'transform var(--duration-base) var(--ease-stamp), filter var(--duration-base) var(--ease-stamp)',
    filter: hovered && onClick ? 'drop-shadow(2px 5px 14px rgba(28,24,16,0.26))' : 'drop-shadow(var(--shadow-stamp))'
  };
  const paper = {
    background: 'var(--surface-stamp, #F0EAD6)',
    padding: '12px 12px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    WebkitMask: perfMask,
    mask: perfMask
  };

  /* Image / content area */
  const imageArea = {
    width: '100%',
    aspectRatio: '4 / 5',
    background: `linear-gradient(135deg, ${inkColor}18 0%, ${inkColor}0a 100%)`,
    border: `1px solid ${inkColor}22`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative'
  };

  /* Stamp footer */
  const footer = {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    borderTop: `1px solid ${inkColor}33`,
    paddingTop: '8px',
    marginTop: '2px'
  };
  const labelStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-lg)',
    color: inkColor,
    letterSpacing: 'var(--tracking-tight)',
    lineHeight: 'var(--leading-tight)',
    margin: 0
  };
  const metaStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-2xs)',
    color: inkColor,
    letterSpacing: 'var(--tracking-stamp)',
    textTransform: 'uppercase',
    opacity: 0.75
  };
  const denomStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-md)',
    fontWeight: 600,
    color: inkColor,
    letterSpacing: 'var(--tracking-wide)',
    alignSelf: 'flex-end',
    marginTop: '-20px',
    marginRight: '2px'
  };
  return React.createElement('div', {
    style: outer,
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  }, React.createElement('div', {
    style: paper
  }, React.createElement('div', {
    style: imageArea
  }, children || React.createElement('span', {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: `${inkColor}66`,
      letterSpacing: 'var(--tracking-wider)',
      textTransform: 'uppercase'
    }
  }, 'stamp image')), React.createElement('div', {
    style: footer
  }, React.createElement('span', {
    style: metaStyle
  }, series), React.createElement('h3', {
    style: labelStyle
  }, label), React.createElement('span', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    }
  }, React.createElement('span', {
    style: metaStyle
  }, [country, date].filter(Boolean).join(' · ')), React.createElement('span', {
    style: denomStyle
  }, denomination)))));
}
Object.assign(__ds_scope, { StampCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StampCard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.PerforatedDivider = __ds_scope.PerforatedDivider;

__ds_ns.StampCard = __ds_scope.StampCard;

})();
