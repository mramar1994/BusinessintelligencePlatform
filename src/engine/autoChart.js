export function pickChartType({ dimensions = [], measures = [] }) {
  const dimCount = dimensions.length;
  const measCount = measures.length;
  if (dimCount === 0 || measCount === 0) return "empty";
  if (dimCount === 1 && measCount === 1) {
    if (dimensions[0] === "month" || dimensions[0] === "date") return "line";
    return "bar";
  }
  if (dimCount === 2 && measCount === 1) return "stacked_bar";
  if (dimCount === 0 && measCount === 2) return "scatter";
  return "table";
}
