export function renderChart({ chartType, rows, dim, measure, dims, measures, override }) {
  const chart = document.getElementById("chart");
  const title = document.getElementById("chartTitle");
  chart.innerHTML = "";
  const type = override && override !== "auto" ? override : chartType;

  if (type === "empty" || !rows.length) {
    title.textContent = "Pick a chart";
    chart.innerHTML = '<div class="empty">Drag a dimension and a measure to see a chart</div>';
    return;
  }

  if (type === "bar" || type === "line") {
    title.textContent = `${measure} by ${dim}`;
    const max = Math.max(...rows.map(r => r.values[measure]));
    const wrap = document.createElement("div");
    wrap.className = "bar-chart";
    rows.forEach(r => {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = `${(r.values[measure] / max) * 100}%`;
      bar.innerHTML = `<em>${r.values[measure].toLocaleString()}</em><span>${r.dims[dim]}</span>`;
      wrap.appendChild(bar);
    });
    chart.appendChild(wrap);
    return;
  }

  title.textContent = "Table";
  const table = document.createElement("table");
  table.className = "data-table";
  table.innerHTML = `
    <thead><tr>${[...dims, ...measures].map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r => `<tr>${
      [...dims.map(d => `<td>${r.dims[d]}</td>`),
       ...measures.map(m => `<td>${(r.values[m] || 0).toLocaleString()}</td>`)].join("")
    }</tr>`).join("")}</tbody>`;
  chart.appendChild(table);
}
