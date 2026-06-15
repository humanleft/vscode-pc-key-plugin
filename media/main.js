(function() {
  const vscode = acquireVsCodeApi();
  const container = document.getElementById("keys-container");
  function renderKeys(keys) {
    if (!container) return;
    container.innerHTML = "";
    const groups = {};
    keys.forEach(k => { (groups[k.category] || (groups[k.category] = [])).push(k); });
    Object.keys(groups).forEach(cat => {
      const g = document.createElement("div"); g.className = "key-group";
      const l = document.createElement("div"); l.className = "group-label";
      l.textContent = cat.charAt(0).toUpperCase() + cat.slice(1); g.appendChild(l);
      const bd = document.createElement("div"); bd.className = "group-buttons";
      groups[cat].forEach(key => {
        const b = document.createElement("button"); b.className = "key-button";
        b.dataset.id = key.id; b.textContent = key.label;
        b.addEventListener("click", () => {
          vscode.postMessage({ type: "sendKey", id: key.id });
          b.classList.add("active"); setTimeout(() => b.classList.remove("active"), 150);
        });
        bd.appendChild(b);
      });
      g.appendChild(bd); container.appendChild(g);
    });
  }
  if (container && container.dataset.keys) {
    try { const k = JSON.parse(container.dataset.keys); if (k.length) renderKeys(k); } catch(e) {}
  }
  window.addEventListener("message", e => { if (e.data.type === "refreshKeys") renderKeys(e.data.keys); });
  document.addEventListener("DOMContentLoaded", () => vscode.postMessage({ type: "webviewReady" }));
})();
