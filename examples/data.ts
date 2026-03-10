import type { DataPoint, TimeSeriesPoint, CategoricalPoint } from "../data-points";

/**
 * Sample time series data for line/area charts
 */
export const timeSeriesData: TimeSeriesPoint[] = [
  { x: "2024-01-01", y: 120 },
  { x: "2024-01-02", y: 132 },
  { x: "2024-01-03", y: 145 },
  { x: "2024-01-04", y: 138 },
  { x: "2024-01-05", y: 156 },
  { x: "2024-01-06", y: 142 },
  { x: "2024-01-07", y: 168 },
  { x: "2024-01-08", y: 175 },
  { x: "2024-01-09", y: 162 },
  { x: "2024-01-10", y: 180 },
];

/**
 * Sample categorical data for bar charts
 */
export const categoricalData: CategoricalPoint[] = [
  { x: "Q1", y: 450 },
  { x: "Q2", y: 520 },
  { x: "Q3", y: 480 },
  { x: "Q4", y: 610 },
];

/**
 * Generic data points for flexible charts
 */
export const genericData: DataPoint<number, number>[] = [
  { x: 0, y: 10 },
  { x: 1, y: 25 },
  { x: 2, y: 18 },
  { x: 3, y: 32 },
  { x: 4, y: 28 },
  { x: 5, y: 45 },
];

/**
 * Multi-series data for comparison charts
 */
export const salesData2023: DataPoint<string, number>[] = [
  { x: "Jan", y: 1200 },
  { x: "Feb", y: 1350 },
  { x: "Mar", y: 1420 },
  { x: "Apr", y: 1280 },
  { x: "May", y: 1500 },
];

export const salesData2024: DataPoint<string, number>[] = [
  { x: "Jan", y: 1400 },
  { x: "Feb", y: 1520 },
  { x: "Mar", y: 1680 },
  { x: "Apr", y: 1450 },
  { x: "May", y: 1750 },
];

/**
 * Stacked bar chart data
 */
export const productA: DataPoint<string, number>[] = [
  { x: "Week 1", y: 200 },
  { x: "Week 2", y: 250 },
  { x: "Week 3", y: 180 },
  { x: "Week 4", y: 220 },
];

export const productB: DataPoint<string, number>[] = [
  { x: "Week 1", y: 150 },
  { x: "Week 2", y: 180 },
  { x: "Week 3", y: 200 },
  { x: "Week 4", y: 190 },
];

export const productC: DataPoint<string, number>[] = [
  { x: "Week 1", y: 100 },
  { x: "Week 2", y: 120 },
  { x: "Week 3", y: 140 },
  { x: "Week 4", y: 130 },
];
