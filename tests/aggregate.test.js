import { test } from "node:test";
import assert from "node:assert/strict";
import { aggregate } from "../src/engine/aggregate.js";
import { applyFilters } from "../src/engine/filter.js";
import { pickChartType } from "../src/engine/autoChart.js";

const rows = [
  { region: "N", category: "A", revenue: 100, units: 10 },
  { region: "N", category: "B", revenue: 50,  units: 5  },
  { region: "S", category: "A", revenue: 200, units: 20 },
  { region: "S", category: "B", revenue: 150, units: 15 }
];

test("sum aggregation by one dimension", () => {
  const result = aggregate(rows, { dimensions: ["region"], measures: [{ name: "revenue", agg: "sum" }] });
  const north = result.find(r => r.dims.region === "N");
  const south = result.find(r => r.dims.region === "S");
  assert.equal(north.values.revenue, 150);
  assert.equal(south.values.revenue, 350);
});

test("avg aggregation returns mean", () => {
  const result = aggregate(rows, { dimensions: ["region"], measures: [{ name: "revenue", agg: "avg" }] });
  const north = result.find(r => r.dims.region === "N");
  assert.equal(north.values.revenue, 75);
});

test("filter by equals narrows rows", () => {
  const filtered = applyFilters(rows, [{ field: "region", op: "equals", value: "N" }]);
  assert.equal(filtered.length, 2);
});

test("filter by in list keeps matching values", () => {
  const filtered = applyFilters(rows, [{ field: "category", op: "in", values: ["A"] }]);
  assert.equal(filtered.length, 2);
  assert.ok(filtered.every(r => r.category === "A"));
});

test("auto chart picks bar for one dim plus one measure", () => {
  assert.equal(pickChartType({ dimensions: ["region"], measures: ["revenue"] }), "bar");
});

test("auto chart picks line when dimension is time", () => {
  assert.equal(pickChartType({ dimensions: ["month"], measures: ["revenue"] }), "line");
});

test("auto chart picks table when many dims and measures", () => {
  assert.equal(pickChartType({ dimensions: ["a", "b"], measures: ["x", "y"] }), "table");
});

test("auto chart returns empty when no measure", () => {
  assert.equal(pickChartType({ dimensions: ["region"], measures: [] }), "empty");
});
