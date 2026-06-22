/**
 * Input — text field with optional label and hint text.
 * Feels like filling in a museum acquisition form.
 */
export function Input({
  label,
  hint,
  error,
  placeholder = '',
  value,
  onChange,
  type = 'text',
  disabled = false,
  id,
}) {
  const [focused, setFocused] = React.useState(false);
  const fieldId = id || `input-${Math.random().toString(36).slice(2,7)}`;

  const wrapStyle = {
    display:       'flex',
    flexDirection: 'column',
    gap:           'var(--space-2)',
    fontFamily:    'var(--font-body)',
  };

  const labelStyle = {
    fontSize:      'var(--text-xs)',
    fontWeight:    500,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-wider)',
    color:         error ? 'var(--color-terra-1)' : 'var(--color-ink-muted)',
  };

  const inputStyle = {
    fontFamily:    'var(--font-body)',
    fontSize:      'var(--text-base)',
    color:         'var(--color-ink)',
    background:    disabled ? 'rgba(28,24,16,0.04)' : 'var(--color-base)',
    border:        `1.5px solid ${error ? 'var(--color-terra-1)' : focused ? 'var(--color-ink)' : 'var(--color-border)'}`,
    borderRadius:  'var(--radius-sm)',
    padding:       '11px 14px',
    outline:       'none',
    width:         '100%',
    boxSizing:     'border-box',
    transition:    'border-color var(--duration-base) var(--ease-stamp)',
    opacity:       disabled ? 0.5 : 1,
    cursor:        disabled ? 'not-allowed' : 'text',
  };

  const hintStyle = {
    fontSize: 'var(--text-xs)',
    color:    error ? 'var(--color-terra-1)' : 'var(--color-ink-faint)',
    lineHeight: 'var(--leading-snug)',
  };

  return React.createElement('div', { style: wrapStyle },
    label && React.createElement('label', { htmlFor: fieldId, style: labelStyle }, label),
    React.createElement('input', {
      id:          fieldId,
      type,
      placeholder,
      value,
      onChange,
      disabled,
      style:       inputStyle,
      onFocus:     () => setFocused(true),
      onBlur:      () => setFocused(false),
    }),
    (hint || error) && React.createElement('span', { style: hintStyle }, error || hint),
  );
}
