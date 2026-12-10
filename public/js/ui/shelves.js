import { state, addField, removeField } from "../state.js";

export function setupShelves() {
  document.querySelectorAll(".dropzone").forEach(zone => {
    zone.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("hover"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("hover"));
    zone.addEventListener("drop", e => {
      e.preventDefault();
      zone.classList.remove("hover");
      const field = JSON.parse(e.dataTransfer.getData("text/plain"));
      const shelf = zone.dataset.zone;
      if (shelf === "values" && field.type !== "measure") return;
      if (shelf !== "values" && field.type !== "dimension") return;
      addField(shelf, field);
    });
  });
}

export function renderShelves() {
  ["rows", "columns", "values"].forEach(shelf => {
    const zone = document.querySelector(`.dropzone[data-zone="${shelf}"]`);
    zone.innerHTML = "";
    state[shelf].forEach(f => {
      const pill = document.createElement("div");
      pill.className = "pill";
      pill.innerHTML = `${f.name}<button aria-label="remove">×</button>`;
      pill.querySelector("button").addEventListener("click", () => removeField(shelf, f.name));
      zone.appendChild(pill);
    });
  });
}
