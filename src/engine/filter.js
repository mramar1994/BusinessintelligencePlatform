export function applyFilters(rows, filters = []) {
  if (!filters.length) return rows;
  return rows.filter(row => {
    for (const f of filters) {
      const val = row[f.field];
      if (f.op === "in" && !f.values.includes(val)) return false;
      if (f.op === "not_in" && f.values.includes(val)) return false;
      if (f.op === "equals" && val !== f.value) return false;
      if (f.op === "between" && (val < f.min || val > f.max)) return false;
    }
    return true;
  });
}
