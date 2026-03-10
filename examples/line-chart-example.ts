import type { XYChartConfig, BaseSeriesConfig } from "../index";
import { timeSeriesData } from "./data";

/**
 * Example: Line chart configuration for time series data
 */
export const lineChartConfig: XYChartConfig<typeof timeSeriesData[0]> = {
  width: 800,
  height: 400,
  margin: {
    top: 20,
    right: 30,
    bottom: 40,
    left: 50,
  },
  xScale: {
    type: "time",
    domain: [timeSeriesData[0].x, timeSeriesData[timeSeriesData.length - 1].x],
    range: [0, 800],
  },
  yScale: {
    type: "linear",
    domain: [0, 200],
    range: [400, 0],
  },
  series: [
    {
      dataKey: "sales",
      data: timeSeriesData,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      color: "#3b82f6",
    } as BaseSeriesConfig<typeof timeSeriesData[0]>,
  ],
};
