/**
 * Tooltip datum for hover/interaction display
 */
export interface TooltipDatum<T> {
  key: string;
  datum: T;
  x: number | string;
  y: number;
  color?: string;
}
