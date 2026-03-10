/**
 * Accessor function for extracting x values from a datum
 */
export type XAccessor<T> = (d: T) => number | string;

/**
 * Accessor function for extracting y values from a datum
 */
export type YAccessor<T> = (d: T) => number;

/**
 * Collection of accessors for x, y, and optional y0 (baseline for stacked/area charts)
 */
export interface DataAccessors<T> {
  xAccessor: XAccessor<T>;
  yAccessor: YAccessor<T>;
  y0Accessor?: YAccessor<T>;
}
