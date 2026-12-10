export const state = {
  datasetId: null,
  fields: [],
  rows: [],
  columns: [],
  values: [],
  chartType: "auto"
};

const subscribers = new Set();

export function subscribe(fn) { subscribers.add(fn); }
export function notify() { subscribers.forEach(fn => fn(state)); }

export function addField(shelf, field) {
  if (state[shelf].some(f => f.name === field.name)) return;
  state[shelf] = [...state[shelf], field];
  notify();
}

export function removeField(shelf, name) {
  state[shelf] = state[shelf].filter(f => f.name !== name);
  notify();
}

export function setChartType(type) {
  state.chartType = type;
  notify();
}

export function setDataset(datasetId, fields) {
  state.datasetId = datasetId;
  state.fields = fields;
  state.rows = [];
  state.columns = [];
  state.values = [];
  notify();
}
