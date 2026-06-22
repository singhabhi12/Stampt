/**
 * StampCard — displays a generated stamp with perforated edges.
 * The paper background shows through the perf holes.
 * Pass `inkColor` to match the stamp's ink family.
 */
export function StampCard({
  inkColor    = 'var(--color-terra-1)',
  label       = 'Untitled',
  series      = 'Archive Series',
  denomination= '1',
  country     = 'STAMPT',
  date        = '',
  width       = 220,
  children,
  onClick,
}) {
  const [hovered, setHovered] = React.useState(false);

  /* Perforation geometry */
  const r   = 5;   /* hole radius, px */
  const gap = 16;  /* center-to-center spacing, px */

  const perfMask = [
    `radial-gradient(circle at 50% 0,   transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 0    / ${gap}px ${r*2}px repeat-x`,
    `radial-gradient(circle at 50% 100%,transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 100% / ${gap}px ${r*2}px repeat-x`,
    `radial-gradient(circle at 0   50%, transparent calc(${r}px - 0.5px), #000 ${r}px) 0    calc(${gap}px / 2) / ${r*2}px ${gap}px repeat-y`,
    `radial-gradient(circle at 100% 50%,transparent calc(${r}px - 0.5px), #000 ${r}px) 100% calc(${gap}px / 2) / ${r*2}px ${gap}px repeat-y`,
    `linear-gradient(#000, #000) ${r}px ${r}px / calc(100% - ${r*2}px) calc(100% - ${r*2}px) no-repeat`,
  ].join(', ');

  const outer = {
    display:      'inline-flex',
    flexDirection:'column',
    width:        `${width}px`,
    cursor:       onClick ? 'pointer' : 'default',
    transform:    hovered && onClick ? 'translateY(-2px)' : 'none',
    transition:   'transform var(--duration-base) var(--ease-stamp), filter var(--duration-base) var(--ease-stamp)',
    filter:       hovered && onClick
                    ? 'drop-shadow(2px 5px 14px rgba(28,24,16,0.26))'
                    : 'drop-shadow(var(--shadow-stamp))',
  };

  const paper = {
    background:       'var(--surface-stamp, #F0EAD6)',
    padding:          '12px 12px 14px',
    display:          'flex',
    flexDirection:    'column',
    gap:              '8px',
    WebkitMask:       perfMask,
    mask:             perfMask,
  };

  /* Image / content area */
  const imageArea = {
    width:      '100%',
    aspectRatio:'4 / 5',
    background: `linear-gradient(135deg, ${inkColor}18 0%, ${inkColor}0a 100%)`,
    border:     `1px solid ${inkColor}22`,
    display:    'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow:   'hidden',
    position:   'relative',
  };

  /* Stamp footer */
  const footer = {
    display:        'flex',
    flexDirection:  'column',
    gap:            '2px',
    borderTop:      `1px solid ${inkColor}33`,
    paddingTop:     '8px',
    marginTop:      '2px',
  };

  const labelStyle = {
    fontFamily:    'var(--font-display)',
    fontSize:      'var(--text-lg)',
    color:         inkColor,
    letterSpacing: 'var(--tracking-tight)',
    lineHeight:    'var(--leading-tight)',
    margin:        0,
  };

  const metaStyle = {
    fontFamily:    'var(--font-body)',
    fontSize:      'var(--text-2xs)',
    color:         inkColor,
    letterSpacing: 'var(--tracking-stamp)',
    textTransform: 'uppercase',
    opacity:       0.75,
  };

  const denomStyle = {
    fontFamily:    'var(--font-body)',
    fontSize:      'var(--text-md)',
    fontWeight:    600,
    color:         inkColor,
    letterSpacing: 'var(--tracking-wide)',
    alignSelf:     'flex-end',
    marginTop:     '-20px',
    marginRight:   '2px',
  };

  return React.createElement('div', {
    style: outer,
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  },
    React.createElement('div', { style: paper },
      React.createElement('div', { style: imageArea },
        children || React.createElement('span', {
          style: {
            fontFamily:    'var(--font-body)',
            fontSize:      'var(--text-xs)',
            color:         `${inkColor}66`,
            letterSpacing: 'var(--tracking-wider)',
            textTransform: 'uppercase',
          }
        }, 'stamp image')
      ),
      React.createElement('div', { style: footer },
        React.createElement('span', { style: metaStyle }, series),
        React.createElement('h3',  { style: labelStyle }, label),
        React.createElement('span', { style: { display:'flex', justifyContent:'space-between', alignItems:'flex-end' }},
          React.createElement('span', { style: metaStyle }, [country, date].filter(Boolean).join(' · ')),
          React.createElement('span', { style: denomStyle }, denomination),
        ),
      ),
    ),
  );
}
