import { fetchDatasets, fetchDatasetSchema, runQuery } from "./api.js";
import { state, setDataset, setChartType, subscribe } from "./state.js";
import { renderSidebar } from "./ui/sidebar.js";
import { setupShelves, renderShelves } from "./ui/shelves.js";
import { renderChart } from "./ui/chart.js";

async function refreshChart() {
  const dims = [...state.rows, ...state.columns].map(f => f.name);
  const measures = state.values.map(f => ({ name: f.name, agg: "sum" }));
  if (!state.datasetId || dims.length === 0 || measures.length === 0) {
    renderChart({ chartType: "empty", rows: [], dim: "", measure: "", dims: [], measures: [] });
    return;
  }
  const result = await runQuery({
    dataset: state.datasetId,
    dimensions: dims,
    measures
  });
  const dim = dims[0];
  const measure = measures[0].name;
  renderChart({
    chartType: result.chartType,
    rows: result.rows,
    dim,
    measure,
    dims,
    measures: measures.map(m => m.name),
    override: state.chartType
  });
}

subscribe(() => {
  renderShelves();
  refreshChart();
});

document.getElementById("chartType").addEventListener("change", e => {
  setChartType(e.target.value);
});

async function init() {
  setupShelves();
  const datasets = await fetchDatasets();
  if (!datasets.length) return;
  const schema = await fetchDatasetSchema(datasets[0].id);
  setDataset(schema.id, schema.fields);
  renderSidebar(state);
}

init();
