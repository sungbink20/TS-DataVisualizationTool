#!/usr/bin/env node

/**
 * Demo script that runs all chart examples
 */

import { lineChartConfig } from "./line-chart-example";
import { barChartConfig } from "./bar-chart-example";
import { areaChartConfig } from "./area-chart-example";
import { multiSeriesChartConfig } from "./multi-series-example";
import { stackedBarChartConfig } from "./stacked-bar-example";

console.log("=".repeat(60));
console.log("Chart Type Definitions - Example Configurations");
console.log("=".repeat(60));
console.log("\n");

console.log("1️⃣  LINE CHART");
console.log("-".repeat(60));
console.log(JSON.stringify(lineChartConfig, null, 2));
console.log("\n");

console.log("2️⃣  BAR CHART");
console.log("-".repeat(60));
console.log(JSON.stringify(barChartConfig, null, 2));
console.log("\n");

console.log("3️⃣  AREA CHART");
console.log("-".repeat(60));
console.log(JSON.stringify(areaChartConfig, null, 2));
console.log("\n");

console.log("4️⃣  MULTI-SERIES CHART");
console.log("-".repeat(60));
console.log(JSON.stringify(multiSeriesChartConfig, null, 2));
console.log("\n");

console.log("5️⃣  STACKED BAR CHART");
console.log("-".repeat(60));
console.log(JSON.stringify(stackedBarChartConfig, null, 2));
console.log("\n");

console.log("=".repeat(60));
console.log("✅ All examples loaded successfully!");
console.log("=".repeat(60));
