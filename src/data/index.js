import { salesDataset } from "./sales.js";

const datasets = {
  [salesDataset.id]: salesDataset
};

export function listDatasets() {
  return Object.values(datasets).map(d => ({ id: d.id, name: d.name, fields: d.fields }));
}

export function getDataset(id) {
  return datasets[id] || null;
}
