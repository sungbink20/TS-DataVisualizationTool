import type { XYChartConfig, BaseSeriesConfig } from "../index";
import { salesData2023, salesData2024 } from "./data";

/**
 * Example: Multi-series chart comparing two years
 */
export const multiSeriesChartConfig: XYChartConfig<
  typeof salesData2023[0] | typeof salesData2024[0]
> = {
  width: 800,
  height: 500,
  margin: {
    top: 20,
    right: 30,
    bottom: 50,
    left: 60,
  },
  xScale: {
    type: "band",
    domain: salesData2023.map((d) => d.x),
    range: [0, 800],
    padding: 0.2,
  },
  yScale: {
    type: "linear",
    domain: [0, 2000],
    range: [500, 0],
  },
  series: [
    {
      dataKey: "2023",
      data: salesData2023,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      color: "#ef4444",
    } as BaseSeriesConfig<typeof salesData2023[0]>,
    {
      dataKey: "2024",
      data: salesData2024,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      color: "#3b82f6",
    } as BaseSeriesConfig<typeof salesData2024[0]>,
  ],
};
