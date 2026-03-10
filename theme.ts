/**
 * Theme configuration for charts (colors, grid, font)
 */
export interface ThemeConfig {
  /** Primary palette for series (hex or CSS color) */
  colors?: string[];
  /** Grid line color */
  gridColor?: string;
  /** Axis and tick text color */
  textColor?: string;
  /** Font family for labels */
  fontFamily?: string;
  /** Base font size in px */
  fontSize?: number;
  /** Background color of chart area */
  backgroundColor?: string;
}
