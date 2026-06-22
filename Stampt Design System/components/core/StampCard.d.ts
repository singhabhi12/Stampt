/**
 * @startingPoint section="Components" subtitle="Vintage postage stamp card with perforated edges" viewport="600x380"
 */
export interface StampCardProps {
  /** CSS color value for the stamp's ink — use a `--color-*` var or hex */
  inkColor?: string;
  /** Main label / subject shown at stamp bottom */
  label?: string;
  /** Small series text above the label */
  series?: string;
  /** Denomination numeral */
  denomination?: string;
  /** Country or app name text */
  country?: string;
  /** Optional date string */
  date?: string;
  /** Card width in px */
  width?: number;
  /** Click handler — enables hover lift and cursor:pointer */
  onClick?: () => void;
  /** Pass a stamp <img> or illustration here; a placeholder renders if omitted */
  children?: React.ReactNode;
}
