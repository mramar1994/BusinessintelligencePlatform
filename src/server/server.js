import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listDatasets, getDataset } from "../data/index.js";
import { aggregate } from "../engine/aggregate.js";
import { applyFilters } from "../engine/filter.js";
import { pickChartType } from "../engine/autoChart.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

const publicDir = path.join(__dirname, "..", "..", "public");
app.use(express.static(publicDir));

app.get("/api/datasets", (req, res) => {
  res.json(listDatasets());
});

app.get("/api/datasets/:id", (req, res) => {
  const dataset = getDataset(req.params.id);
  if (!dataset) return res.status(404).json({ error: "dataset not found" });
  res.json({ id: dataset.id, name: dataset.name, fields: dataset.fields });
});

app.post("/api/query", (req, res) => {
  const { dataset: id, dimensions = [], measures = [], filters = [] } = req.body || {};
  const dataset = getDataset(id);
  if (!dataset) return res.status(404).json({ error: "dataset not found" });
  const filtered = applyFilters(dataset.rows, filters);
  const result = aggregate(filtered, { dimensions, measures });
  const chartType = pickChartType({ dimensions, measures });
  res.json({ chartType, rows: result });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`BI Platform running at http://localhost:${port}`);
});
