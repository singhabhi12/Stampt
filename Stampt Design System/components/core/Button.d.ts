/**
 * @startingPoint section="Components" subtitle="Stamped button — primary, secondary, ghost & ink-family variants" viewport="600x180"
 */
export interface ButtonProps {
  /** Visual style of the button */
  variant?: 'primary' | 'secondary' | 'ghost' | 'forest' | 'terra' | 'indigo' | 'sepia';
  /** Size tier */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled state — reduces opacity and blocks interaction */
  disabled?: boolean;
  /** Expand to fill container width */
  fullWidth?: boolean;
  /** HTML button type */
  type?: 'button' | 'submit' | 'reset';
  /** Click handler */
  onClick?: () => void;
  children?: React.ReactNode;
}
