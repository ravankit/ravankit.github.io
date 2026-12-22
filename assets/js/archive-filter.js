document.querySelectorAll(".more-authors").forEach((button) => {
  button.addEventListener("click", () => button.replaceWith(button.dataset.authors));
});

document.querySelectorAll(".links a:not([href])").forEach((link) => {
  const panel = link.closest("li").querySelector("div." + link.classList[0]);
  if (!panel) return;
  const button = document.createElement("button");
  button.textContent = link.textContent.trim();
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    button.setAttribute("aria-expanded", String(!panel.classList.toggle("hidden")));
  });
  link.replaceWith(button);
});

const groups = Array.from(document.querySelectorAll(".year"), (year) => {
  const list = year.nextElementSibling;
  const rows = Array.from(list.children, (item) => {
    const extra = item.querySelector("[data-authors]");
    const authors = extra ? extra.dataset.authors : "";
    const text = [year.textContent, item.querySelector(".title").textContent,
      item.querySelector(".author").textContent, authors, item.querySelector(".periodical").textContent]
      .join(" ").toLowerCase().replace(/\s+/g, " ");
    return { item, text };
  });
  return { year, list, rows };
});

const search = document.querySelector(".tools input");
function filterPapers() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  for (const { year, list, rows } of groups) {
    let count = 0;
    for (const { item, text } of rows) {
      item.hidden = !words.every((word) => text.includes(word));
      if (!item.hidden) item.value = ++count;
    }
    year.hidden = list.hidden = count === 0;
  }
  document.querySelectorAll(".publication-section").forEach((section) => {
    section.hidden = !section.querySelector("li:not([hidden])");
  });
  document.querySelector("#empty").hidden = !!document.querySelector(".publication-section:not([hidden])");
}
search.addEventListener("input", filterPapers);
filterPapers();
