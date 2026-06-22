/**
 * Badge — small label for categories, statuses, and stamp counts.
 * Ink-family variants map to the four Stampt color families.
 */
export function Badge({
  label = '',
  variant = 'default',
  size = 'md',
  dot = false,
}) {
  const base = {
    display:        'inline-flex',
    alignItems:     'center',
    gap:            '5px',
    fontFamily:     'var(--font-body)',
    fontWeight:     500,
    textTransform:  'uppercase',
    letterSpacing:  'var(--tracking-stamp)',
    borderRadius:   'var(--radius-xs)',
    border:         '1px solid transparent',
    whiteSpace:     'nowrap',
  };

  const sizes = {
    sm: { fontSize: 'var(--text-2xs)', padding: '3px 8px' },
    md: { fontSize: 'var(--text-xs)',  padding: '4px 10px' },
    lg: { fontSize: 'var(--text-sm)',  padding: '6px 13px' },
  };

  const variants = {
    default:  { background: 'var(--color-base-deep)', color: 'var(--color-ink-muted)',  border: '1px solid var(--color-border)' },
    forest:   { background: 'rgba(27,67,50,0.10)',    color: 'var(--color-forest-1)',   border: '1px solid rgba(27,67,50,0.25)' },
    terra:    { background: 'rgba(181,72,30,0.10)',   color: 'var(--color-terra-1)',    border: '1px solid rgba(181,72,30,0.25)' },
    indigo:   { background: 'rgba(28,43,74,0.10)',    color: 'var(--color-indigo-1)',   border: '1px solid rgba(28,43,74,0.25)' },
    sepia:    { background: 'rgba(92,69,48,0.10)',    color: 'var(--color-sepia-1)',    border: '1px solid rgba(92,69,48,0.25)' },
    ink:      { background: 'var(--color-ink)',        color: 'var(--color-base)',       border: '1px solid var(--color-ink)' },
  };

  const dotEl = dot ? React.createElement('span', {
    style: {
      width:        '5px',
      height:       '5px',
      borderRadius: '50%',
      background:   'currentColor',
      flexShrink:   0,
    }
  }) : null;

  return React.createElement('span', {
    style: {
      ...base,
      ...(sizes[size] || sizes.md),
      ...(variants[variant] || variants.default),
    },
  }, dotEl, label);
}
