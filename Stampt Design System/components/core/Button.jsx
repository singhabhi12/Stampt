/**
 * Button — primary interactive control for Stampt.
 * Feels pressed or stamped, not flat. Variants: primary, secondary, ghost,
 * forest, terra, indigo, sepia.
 */
export function Button({
  variant = 'primary',
  size    = 'md',
  disabled = false,
  fullWidth = false,
  onClick,
  children,
  type = 'button',
}) {
  const [pressed, setPressed] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  const base = {
    display:         'inline-flex',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             '6px',
    fontFamily:      'var(--font-body)',
    fontWeight:      500,
    textTransform:   'uppercase',
    letterSpacing:   'var(--tracking-wider)',
    border:          'none',
    borderRadius:    'var(--radius-sm)',
    cursor:          disabled ? 'not-allowed' : 'pointer',
    opacity:         disabled ? 0.38 : 1,
    transition:      'transform var(--duration-fast) var(--ease-stamp), box-shadow var(--duration-fast) var(--ease-stamp), background var(--duration-base) var(--ease-stamp)',
    userSelect:      'none',
    WebkitTapHighlightColor: 'transparent',
    textDecoration:  'none',
    position:        'relative',
    whiteSpace:      'nowrap',
    width:           fullWidth ? '100%' : 'auto',
    boxSizing:       'border-box',
  };

  const sizes = {
    sm: { fontSize: 'var(--text-xs)', padding: '9px 18px',  lineHeight: 1 },
    md: { fontSize: 'var(--text-sm)', padding: '12px 24px', lineHeight: 1 },
    lg: { fontSize: 'var(--text-base)',padding: '15px 30px',lineHeight: 1 },
  };

  const colorMap = {
    primary:  { bg: 'var(--color-ink)',      fg: 'var(--color-base)',    shadowColor: 'rgba(28,24,16,0.55)' },
    forest:   { bg: 'var(--color-forest-1)', fg: '#F7F2E9',              shadowColor: 'rgba(27,67,50,0.55)' },
    terra:    { bg: 'var(--color-terra-1)',   fg: '#F7F2E9',              shadowColor: 'rgba(181,72,30,0.55)'},
    indigo:   { bg: 'var(--color-indigo-1)', fg: '#F7F2E9',              shadowColor: 'rgba(28,43,74,0.55)' },
    sepia:    { bg: 'var(--color-sepia-1)',   fg: '#F7F2E9',              shadowColor: 'rgba(92,69,48,0.55)' },
  };

  const filled = colorMap[variant];

  const variantStyle = filled ? {
    background: filled.bg,
    color:      filled.fg,
    border:     `2px solid ${filled.bg}`,
    boxShadow:  pressed ? 'none' : `0 3px 0 ${filled.shadowColor}`,
    transform:  pressed ? 'translateY(3px)' : 'translateY(0)',
  } : variant === 'secondary' ? {
    background: hovered ? 'rgba(28,24,16,0.05)' : 'transparent',
    color:      'var(--color-ink)',
    border:     '1.5px solid var(--color-ink)',
    boxShadow:  pressed ? 'var(--shadow-pressed)' : 'none',
    transform:  pressed ? 'translateY(1px)' : 'translateY(0)',
  } : {
    /* ghost */
    background: hovered ? 'rgba(28,24,16,0.04)' : 'transparent',
    color:      'var(--color-ink)',
    border:     '1.5px solid transparent',
    textTransform: 'none',
    letterSpacing: 'var(--tracking-wide)',
    fontWeight:  400,
    boxShadow:   'none',
    transform:   'translateY(0)',
  };

  return React.createElement('button', {
    type,
    disabled,
    style: { ...base, ...sizes[size] || sizes.md, ...variantStyle },
    onClick: disabled ? undefined : onClick,
    onMouseDown:  () => !disabled && setPressed(true),
    onMouseUp:    () => setPressed(false),
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => { setPressed(false); setHovered(false); },
    onTouchStart: () => !disabled && setPressed(true),
    onTouchEnd:   () => setPressed(false),
  }, children);
}
