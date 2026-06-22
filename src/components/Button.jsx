import { useState } from 'react';
import { T } from '../lib/stamp.js';

/* "Pressed/stamped" button. A filled variant lifts on a 3px coloured shadow
   and presses down (translateY(3px)) on tap, like inking a rubber stamp.
   Pass `color`/`shadow` to ink it in a family; omit for the default ink. */
export default function Button({
  children, onClick, variant = 'filled', color = T.ink, shadow = 'rgba(28,24,16,0.55)',
  disabled = false, height = 54, icon, style, fullWidth = true,
}) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const base = {
    width: fullWidth ? '100%' : 'auto', height, border: 'none', borderRadius: 'var(--radius-sm)',
    fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
    textTransform: 'uppercase', letterSpacing: '0.12em',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    cursor: disabled ? 'default' : 'pointer', userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    transition: 'transform 80ms var(--ease-stamp), box-shadow 80ms var(--ease-stamp), background 160ms var(--ease-stamp)',
    ...style,
  };

  let variantStyle;
  if (variant === 'filled') {
    variantStyle = {
      background: disabled ? T.border : color,
      color: disabled ? T.inkFaint : T.base,
      boxShadow: disabled || pressed ? 'none' : `0 3px 0 ${shadow}`,
      transform: pressed && !disabled ? 'translateY(3px)' : 'translateY(0)',
    };
  } else if (variant === 'secondary') {
    variantStyle = {
      background: pressed ? T.baseDeep : hovered ? 'rgba(28,24,16,0.04)' : 'transparent',
      color: T.inkMuted, border: `1.5px solid ${T.border}`,
    };
  } else {
    // ghost
    variantStyle = {
      background: hovered ? 'rgba(28,24,16,0.04)' : 'transparent',
      color: T.inkMuted, textTransform: 'none', letterSpacing: '0.02em', fontWeight: 400,
    };
  }

  const handlers = disabled ? {} : {
    onClick,
    onPointerDown: () => setPressed(true),
    onPointerUp: () => setPressed(false),
    onPointerLeave: () => { setPressed(false); setHovered(false); },
    onPointerEnter: () => setHovered(true),
  };

  return (
    <button type="button" disabled={disabled} style={{ ...base, ...variantStyle }} {...handlers}>
      {icon}{children}
    </button>
  );
}
