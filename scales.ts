/**
 * D3/Visx scale types
 */
export type ScaleType =
  | "linear"
  | "log"
  | "band"
  | "ordinal"
  | "point"
  | "time";

/**
 * Scale configuration aligned with D3/Visx scales
 */
export interface ScaleConfig<TDomain = number | string> {
  type: ScaleType;
  domain?: TDomain[];
  range?: [number, number];
  round?: boolean;
  clamp?: boolean;
  /** Padding for band/point scales */
  padding?: number;
}
