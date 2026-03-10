import type { XYChartConfig, AreaSeriesConfig } from "../index";
import { timeSeriesData } from "./data";

/**
 * Example: Area chart configuration with baseline
 */
export const areaChartConfig: XYChartConfig<typeof timeSeriesData[0]> = {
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
      type: "area",
      dataKey: "revenue",
      data: timeSeriesData,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      y0Accessor: () => 0, // Baseline at y=0
      color: "#8b5cf6",
    } as AreaSeriesConfig<typeof timeSeriesData[0]>,
  ],
};
