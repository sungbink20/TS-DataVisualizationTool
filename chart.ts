import type { ScaleConfig } from "./scales";
import type { BaseSeriesConfig } from "./series";
import type { AxisConfig } from "./axis";

export interface ChartConfig {
  width: number;
  height: number;
  margin?: { top: number; right: number; bottom: number; left: number };
  xScale?: ScaleConfig;
  yScale?: ScaleConfig;
  /** Optional axis configuration for X and Y */
  xAxis?: AxisConfig;
  yAxis?: AxisConfig;
}

/**
 * XY chart configuration with multiple series
 */
export interface XYChartConfig<T> extends ChartConfig {
  series: BaseSeriesConfig<T>[];
}

/**
 * Radar chart configuration: one dimension per label, one or more series
 */
export interface RadarChartConfig {
  width: number;
  height: number;
  /** Labels for each axis (dimension) */
  labels: string[];
  /** Each series has a label and values per dimension */
  series: { label: string; data: number[]; color?: string }[];
}
