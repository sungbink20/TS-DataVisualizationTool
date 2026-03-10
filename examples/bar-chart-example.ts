import type { XYChartConfig, BaseSeriesConfig } from "../index";
import { categoricalData } from "./data";

/**
 * Example: Bar chart configuration for categorical data
 */
export const barChartConfig: XYChartConfig<typeof categoricalData[0]> = {
  width: 600,
  height: 400,
  margin: {
    top: 20,
    right: 20,
    bottom: 40,
    left: 60,
  },
  xScale: {
    type: "band",
    domain: categoricalData.map((d) => d.x),
    range: [0, 600],
    padding: 0.2,
  },
  yScale: {
    type: "linear",
    domain: [0, 700],
    range: [400, 0],
  },
  series: [
    {
      dataKey: "quarters",
      data: categoricalData,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      color: "#10b981",
    } as BaseSeriesConfig<typeof categoricalData[0]>,
  ],
};
