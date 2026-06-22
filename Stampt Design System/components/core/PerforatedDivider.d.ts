export interface PerforatedDividerProps {
  /** Fill color of the strip itself */
  color?: string;
  /** Color of the perf holes (should match the page background) */
  holeColor?: string;
  /** Strip height in px */
  height?: number;
  /** Radius of each perforation hole in px */
  holeRadius?: number;
  /** Center-to-center spacing between holes in px */
  holeSpacing?: number;
  /** Optional label text centered in the strip */
  label?: string;
}
