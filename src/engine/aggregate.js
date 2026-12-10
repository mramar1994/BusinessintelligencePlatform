const AGGREGATORS = {
  sum: (a, b) => a + b,
  avg: null,
  min: (a, b) => Math.min(a, b),
  max: (a, b) => Math.max(a, b),
  count: (a) => a + 1
};

export function aggregate(rows, { dimensions = [], measures = [] }) {
  const groups = new Map();
  for (const row of rows) {
    const key = dimensions.map(d => row[d]).join(" | ");
    if (!groups.has(key)) {
      groups.set(key, {
        dims: dimensions.reduce((acc, d) => (acc[d] = row[d], acc), {}),
        values: {},
        _counts: {}
      });
    }
    const g = groups.get(key);
    for (const m of measures) {
      const agg = m.agg || "sum";
      const val = row[m.name] || 0;
      g._counts[m.alias || m.name] = (g._counts[m.alias || m.name] || 0) + 1;
      const key2 = m.alias || m.name;
      if (agg === "avg") {
        g.values[key2] = (g.values[key2] || 0) + val;
      } else if (agg === "count") {
        g.values[key2] = (g.values[key2] || 0) + 1;
      } else {
        const fn = AGGREGATORS[agg];
        g.values[key2] = key2 in g.values ? fn(g.values[key2], val) : val;
      }
    }
  }
  const result = [];
  for (const g of groups.values()) {
    for (const m of measures) {
      const key2 = m.alias || m.name;
      if ((m.agg || "sum") === "avg") g.values[key2] = g.values[key2] / g._counts[key2];
    }
    delete g._counts;
    result.push(g);
  }
  return result;
}
