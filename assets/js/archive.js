(() => {
  const form = document.getElementById("archive-filters");
  const results = document.getElementById("archive-results");
  if (!form || !results) return;

  const normalize = value => value.normalize("NFKC").toLocaleLowerCase().trim();
  const count = document.getElementById("archive-count");
  const empty = document.getElementById("archive-empty");
  const fields = ["q", "type", "status", "topic", "exhibition", "sort"];
  const items = [...results.querySelectorAll("[data-archive-work]")].map(node => ({
    node,
    text: normalize(node.dataset.search),
    type: node.dataset.type,
    status: node.dataset.status,
    topics: JSON.parse(node.dataset.topics),
    exhibitions: JSON.parse(node.dataset.exhibitions),
    published: Number(node.dataset.published),
    updated: Number(node.dataset.updated),
  }));

  function render(updateURL) {
    const { q, type, status, topic, exhibition, sort } = Object.fromEntries(new FormData(form));
    const words = normalize(q).split(/\s+/u).filter(Boolean);
    const chosenSort = sort === "updated" ? "updated" : "published";
    const order = [...items].sort((a, b) =>
      b[chosenSort] - a[chosenSort] || b.published - a.published);
    let visible = 0;
    const rows = document.createDocumentFragment();
    for (const item of order) {
      const matches = words.every(word => item.text.includes(word)) &&
        (!type || type === item.type) &&
        (!status || status === item.status) &&
        (!topic || item.topics.includes(topic)) &&
        (!exhibition || item.exhibitions.includes(exhibition));
      item.node.hidden = !matches;
      if (matches) visible++;
      rows.append(item.node);
    }
    results.append(rows);
    count.textContent = visible + (visible === 1 ? " work" : " works");
    empty.hidden = visible > 0 || items.length === 0;

    if (updateURL) {
      const url = new URL(location.href);
      for (const key of fields) {
        const value = form.elements[key].value;
        if (value && !(key === "sort" && value === "published")) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      try { history.replaceState(null, "", url); } catch { /* Local file preview can still filter. */ }
    }
  }

  const initial = new URLSearchParams(location.search);
  for (const key of fields) {
    const field = form.elements[key];
    const value = initial.get(key);
    if (value !== null && (!field.options || [...field.options].some(option => option.value === value))) {
      field.value = value;
    }
  }
  form.hidden = false;
  form.addEventListener("input", () => render(true));
  form.addEventListener("submit", event => { event.preventDefault(); render(true); });
  form.addEventListener("reset", () => setTimeout(() => render(true), 0));
  render(false);
})();
