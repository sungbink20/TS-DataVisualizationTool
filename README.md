# Chart Type Definitions

TypeScript type definitions for charting and data visualization libraries (D3, Visx, Chart.js, etc.).

## Overview

This package provides comprehensive TypeScript types for:

- **Data points** — `DataPoint`, `TimeSeriesPoint`, `CategoricalPoint`
- **Accessors** — `XAccessor`, `YAccessor`, `DataAccessors`
- **Series** — `SeriesType`, `BaseSeriesConfig`, `AreaSeriesConfig`, `BarStackSeriesConfig`
- **Scales** — `ScaleType`, `ScaleConfig`
- **Chart config** — `ChartConfig`, `XYChartConfig`, `RadarChartConfig`
- **Axis** — `AxisConfig` (label, scaleType, domain, tickFormat)
- **Theme** — `ThemeConfig` (colors, grid, font)
- **Annotations** — `AnnotationConfig`, `AnnotationType`
- **Tooltips** — `TooltipDatum`

## Installation

```bash
npm install
```

## Usage

### Basic Example

```typescript
import type { XYChartConfig, BaseSeriesConfig } from "./index";
import { timeSeriesData } from "./examples/data";

const chartConfig: XYChartConfig<typeof timeSeriesData[0]> = {
  width: 800,
  height: 400,
  series: [
    {
      dataKey: "sales",
      data: timeSeriesData,
      xAccessor: (d) => d.x,
      yAccessor: (d) => d.y,
      color: "#3b82f6",
    },
  ],
};
```

## Running the App

### React app (recommended)

Full visualization tool with upload, multi-series, scales, zoom, export, and more:

```bash
npm run web
```

Then open **http://localhost:5173**.

**Features:**

- **Upload** — CSV or JSON (RFC 4180 CSV, column type inference, optional `maxRows` truncation)
- **Multi-series** — Select multiple Y columns; line, bar (grouped/stacked), area (stacked), scatter, radar
- **Scale & axes** — X scale (auto/category/linear/time), Y scale (linear/log), optional axis labels
- **Interactivity** — Full-row tooltips, zoom & pan (line/area/scatter), reset zoom
- **Export** — Download chart as PNG
- **Share** — Copy URL with encoded config; reopen to restore settings
- **Saved configs** — Save/load named configs via localStorage
- **Dashboard** — Add current chart to a dashboard list; load or remove later
- **Theme** — Light/dark mode (persisted)

Sample data when running the app: **/sample-data.csv**, **/sample-data.json** (from `web/public/`).

### Static HTML

Charts and a simple upload UI, no build:

```bash
npm run serve
```

Or open `examples/index.html` in your browser (`npm run view`). For multi-series, scale controls, zoom, and export, use the React app (`npm run web`).

### JSON configurations (CLI)

Print example configurations as JSON:

```bash
npm run demo
```

Individual examples:

```bash
npx tsx examples/line-chart-example.ts
npx tsx examples/bar-chart-example.ts
npx tsx examples/area-chart-example.ts
npx tsx examples/multi-series-example.ts
npx tsx examples/stacked-bar-example.ts
```

## Type checking

```bash
npm run type-check
```

## Examples

- **Type-driven examples** — `examples/` (configs and `examples/data.ts`)
- **Sample files** — `examples/sample-data.csv`, `examples/sample-data.json`; also in `web/public/` for the React app

## Scripts

| Script        | Description                          |
|---------------|--------------------------------------|
| `npm run web` | Start React app (Vite dev server)    |
| `npm run web:build` | Build React app for production (from repo root) |
| `npm run serve`    | Serve `examples/` with http-server   |
| `npm run view`     | Open `examples/index.html`          |
| `npm run demo`     | Print example chart configs as JSON |
| `npm run type-check` | Run `tsc --noEmit`                |
| `npm run build`    | Compile TypeScript (root package)   |
