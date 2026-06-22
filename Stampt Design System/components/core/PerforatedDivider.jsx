/**
 * PerforatedDivider — horizontal strip with stamp-perforation holes along
 * both edges. Used as a section separator and decorative motif.
 */
export function PerforatedDivider({
  color       = 'var(--color-base-deep)',
  holeColor   = 'var(--color-base)',
  height      = 24,
  holeRadius  = 5,
  holeSpacing = 16,
  label,
}) {
  /* The divider uses the "background circle overlay" trick:
     page-colored circles are painted over the strip edges to simulate perf holes.
     Works perfectly on a solid-color page background. */
  const stripStyle = {
    position:  'relative',
    height:    `${height}px`,
    background: color,
    display:   'flex',
    alignItems:'center',
    justifyContent: 'center',
    overflow:  'visible',
  };

  /* Shared edge overlay style */
  const edgeStyle = (position) => ({
    position:       'absolute',
    [position]:     `-${holeRadius}px`,
    left:           0,
    right:          0,
    height:         `${holeRadius * 2}px`,
    backgroundImage:`radial-gradient(circle at 50% 50%, ${holeColor} ${holeRadius - 0.5}px, transparent ${holeRadius}px)`,
    backgroundSize: `${holeSpacing}px ${holeRadius * 2}px`,
    backgroundPosition: `${holeSpacing / 2}px 50%`,
    backgroundRepeat: 'repeat-x',
    pointerEvents:  'none',
    zIndex:          1,
  });

  const labelStyle = {
    fontFamily:    'var(--font-body)',
    fontSize:      'var(--text-xs)',
    fontWeight:    500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-stamp)',
    color:         'var(--color-ink-faint)',
    position:      'relative',
    zIndex:         2,
  };

  return React.createElement('div', { style: stripStyle },
    React.createElement('div', { style: edgeStyle('top') }),
    label && React.createElement('span', { style: labelStyle }, label),
    React.createElement('div', { style: edgeStyle('bottom') }),
  );
}
