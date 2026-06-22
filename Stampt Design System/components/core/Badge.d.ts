export interface BadgeProps {
  /** Text to display inside the badge */
  label?: string;
  /** Color family variant */
  variant?: 'default' | 'forest' | 'terra' | 'indigo' | 'sepia' | 'ink';
  /** Size tier */
  size?: 'sm' | 'md' | 'lg';
  /** Show a small dot indicator before the label */
  dot?: boolean;
}
