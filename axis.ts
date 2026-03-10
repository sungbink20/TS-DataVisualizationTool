import type { ScaleType } from "./scales";

/**
 * Axis/scale configuration for chart axes (label, scale type, formatting)
 */
export interface AxisConfig {
  /** Display label for the axis */
  label?: string;
  /** Scale type (linear, log, category, time, etc.) */
  scaleType: ScaleType;
  /** Optional domain [min, max] or category list */
  domain?: (number | string)[];
  /** Optional tick format (e.g. for numbers or dates) */
  tickFormat?: string;
}
