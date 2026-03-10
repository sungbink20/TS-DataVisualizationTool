import type { XYChartConfig, BarStackSeriesConfig, BaseSeriesConfig } from "../index";
import { productA, productB, productC } from "./data";

/**
 * Example: Stacked bar chart configuration
 */
export const stackedBarChartConfig: XYChartConfig<
  typeof productA[0] | typeof productB[0] | typeof productC[0]
> = {
  width: 700,
  height: 450,
  margin: {
    top: 20,
    right: 20,
    bottom: 50,
    left: 60,
  },
  xScale: {
    type: "band",
    domain: productA.map((d) => d.x),
    range: [0, 700],
    padding: 0.3,
  },
  yScale: {
    type: "linear",
    domain: [0, 600], // Max sum of all products
    range: [450, 0],
  },
  series: [
    {
      type: "barStack",
      dataKey: "products",
      data: [], // Empty for stack config
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      children: [
        {
          dataKey: "productA",
          data: productA,
          xAccessor: (d) => d.x,
          yAccessor: (d) => d.y,
          color: "#f59e0b",
        } as BaseSeriesConfig<typeof productA[0]>,
        {
          dataKey: "productB",
          data: productB,
          xAccessor: (d) => d.x,
          yAccessor: (d) => d.y,
          color: "#10b981",
        } as BaseSeriesConfig<typeof productB[0]>,
        {
          dataKey: "productC",
          data: productC,
          xAccessor: (d) => d.x,
          yAccessor: (d) => d.y,
          color: "#3b82f6",
        } as BaseSeriesConfig<typeof productC[0]>,
      ],
    } as BarStackSeriesConfig<typeof productA[0]>,
  ],
};
