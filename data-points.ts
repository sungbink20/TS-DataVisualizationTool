/**
 * Generic data point - flexible for any x/y pairing
 */
export interface DataPoint<TX = number | string, TY = number> {
  x: TX;
  y: TY;
  [key: string]: unknown;
}

/**
 * Time-series variant for date-based charts
 */
export interface TimeSeriesPoint extends DataPoint<string, number> {
  x: string; // ISO date string
  y: number;
}

/**
 * Categorical bar chart data point
 */
export interface CategoricalPoint extends DataPoint<string, number> {
  x: string; // Category label
  y: number;
}
