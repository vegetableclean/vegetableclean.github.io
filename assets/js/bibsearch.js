document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("bibsearch");
  if (!input) return;
  const items = [...document.querySelectorAll("ol.bibliography > li")];
  const groups = [...document.querySelectorAll("ol.bibliography")];
  const status = document.getElementById("bibsearch-status");
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
  const searchable = items.map((item) => normalize(item.textContent));
  const filterItems = () => {
    const query = normalize(input.value);
    let count = 0;
    items.forEach((item, index) => {
      const matches = searchable[index].includes(query);
      item.classList.toggle("unloaded", !matches);
      if (matches) count += 1;
    });
    groups.forEach((group) => {
      const empty = !group.querySelector("li:not(.unloaded)");
      group.classList.toggle("unloaded", empty);
      const heading = group.previousElementSibling;
      if (heading?.matches("h2.bibliography, h3.bibliography")) heading.classList.toggle("unloaded", empty);
    });
    document.querySelectorAll("h2.bibliography").forEach((heading) => {
      let next = heading.nextElementSibling;
      let visible = false;
      while (next && next.tagName !== "H2") {
        if (next.matches("ol.bibliography") && !next.classList.contains("unloaded")) visible = true;
        next = next.nextElementSibling;
      }
      heading.classList.toggle("unloaded", !visible);
    });
    if (status) {
      status.textContent = count === 0
        ? "No papers found. Try another term or clear your search."
        : `${count} ${count === 1 ? "paper" : "papers"}${query ? ` matching ?${input.value.trim()}?` : ""}`;
    }
  };
  let timeout;
  input.addEventListener("input", () => {
    clearTimeout(timeout);
    timeout = setTimeout(filterItems, 150);
  });
  const readHash = () => {
    clearTimeout(timeout);
    try {
      const value = decodeURIComponent(window.location.hash.slice(1));
      input.value = value && document.getElementById(value) ? "" : value;
    } catch {
      input.value = "";
    }
    filterItems();
  };
  window.addEventListener("hashchange", readHash);
  readHash();
});
