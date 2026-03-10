import type { XAccessor, YAccessor } from "./accessors";

export type SeriesType =
  | "bar"
  | "line"
  | "area"
  | "glyph"
  | "barStack"
  | "barGroup";

/**
 * Base series configuration mirroring Visx series props
 * (BarSeries, LineSeries, AreaSeries, GlyphSeries)
 */
export interface BaseSeriesConfig<T> {
  dataKey: string;
  data: T[];
  xAccessor: XAccessor<T>;
  yAccessor: YAccessor<T>;
  color?: string;
}

/**
 * Area series configuration with optional y0 baseline accessor
 */
export interface AreaSeriesConfig<T> extends BaseSeriesConfig<T> {
  type: "area";
  y0Accessor?: YAccessor<T>;
}

/**
 * Bar stack configuration for stacked bar charts
 */
export interface BarStackSeriesConfig<T> extends BaseSeriesConfig<T> {
  type: "barStack";
  children: BaseSeriesConfig<T>[];
}
