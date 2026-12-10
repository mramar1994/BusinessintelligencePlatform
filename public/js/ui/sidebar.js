export function renderSidebar(state) {
  const ul = document.getElementById("fields");
  ul.innerHTML = "";
  state.fields.forEach(f => {
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.name = f.name;
    li.dataset.type = f.type;
    li.innerHTML = `<span class="tag ${f.type}">${f.type === "measure" ? "M" : "D"}</span> ${f.name}`;
    li.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", JSON.stringify({ name: f.name, type: f.type }));
    });
    ul.appendChild(li);
  });
}
