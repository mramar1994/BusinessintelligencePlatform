export async function fetchDatasets() {
  const res = await fetch("/api/datasets");
  return res.json();
}

export async function fetchDatasetSchema(id) {
  const res = await fetch(`/api/datasets/${id}`);
  return res.json();
}

export async function runQuery(body) {
  const res = await fetch("/api/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}
