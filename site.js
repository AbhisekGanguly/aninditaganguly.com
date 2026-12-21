// When the PDF is ready, set this to its relative path, e.g. "assets/cv.pdf".
const cvFile = "";

if (cvFile) {
  document.querySelectorAll(".cv").forEach(link => {
    link.href = cvFile;
    link.target = "_blank";
    link.rel = "noopener";
    link.querySelector("span").textContent = "View CV";
  });
}

const menu = document.querySelector(".toggle");
const nav = document.querySelector("nav");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) closeMenu();
});

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function publicationLink(paper) {
  const link = element("a", paper.title);
  link.href = paper.url || "https://doi.org/" + paper.doi;
  link.target = "_blank";
  link.rel = "noopener";
  link.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="assets/icons.svg#up-right"/></svg>');
  return link;
}

function renderPaper(paper) {
  const article = element("article", "", "paper");
  const meta = element("div");
  meta.append(element("time", paper.year), element("small", paper.type));
  const body = element("div");
  const title = element("h3");
  title.append(publicationLink(paper));
  const authors = element("p");
  paper.authors.forEach((name, index) => {
    if (index) authors.append(", ");
    authors.append(/^(Anindita|A\.) Ganguly$/.test(name) ? element("strong", name) : name);
  });
  body.append(title, authors, element("p", paper.journal, "journal"));
  article.append(meta, body);
  return article;
}

const list = document.querySelector(".papers");
const archive = document.querySelector(".archive");
if (archive) {
  const form = archive.querySelector("form");
  const search = form.querySelector("input");
  const year = form.querySelector("#year");
  const type = form.querySelector("#type");
  const status = archive.querySelector('[role="status"]');
  const reset = archive.querySelector("button");
  const years = [...new Set(publications.map(p => p.year))].sort((a,b) => b - a);
  years.forEach(value => year.add(new Option(value, value)));

  function filter() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    const matches = publications.filter(p => {
      if (year.value && p.year !== Number(year.value)) return false;
      if (type.value && p.type !== type.value) return false;
      const text = [p.title, ...p.authors, p.journal, p.doi, p.year].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    });
    status.textContent = matches.length + (matches.length === 1 ? " publication" : " publications");
    reset.hidden = !(year.value || type.value || search.value);
    list.replaceChildren(...matches.map(renderPaper));
    if (!matches.length) {
      list.append(element("p", "No matches. Try a different search or clear the filters.", "empty"));
    }
  }
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", filter);
  reset.addEventListener("click", () => {
    form.reset();
    filter();
    search.focus();
  });
  filter();
} else {
  const sections = document.querySelectorAll("main > section");
  const links = nav.querySelectorAll("a:not(.btn)");
  function setActive() {
    let active = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top < 150) active = i;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = -1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  const areas = {
    materials: {
      title: "Biomaterials & Tissue Repair",
      description: "How can a wound dressing respond to the tissue around it? I study materials that release oxygen in response to light or mechanical stimulation, and how structures built from proteins can support tissue repair.",
      papers: ["10.1021/acsnanoscienceau.5c00108", "10.1016/j.mattod.2025.07.009", "10.1016/j.cej.2023.146744"]
    },
    delivery: {
      title: "Targeted Drug Delivery",
      description: "I investigate how ultrasound can control when and where a material releases a drug. My work with molybdenum disulfide nanoflowers explores this approach for inflammation and congenital heart disease.",
      papers: ["10.1016/j.apmt.2024.102434", "10.1016/j.nanoen.2024.109732"]
    },
    sensors: {
      title: "Biosensors & Diagnostics",
      description: "I develop sensors that detect small chemical and biological signals in complex samples. My projects include a wearable device for sweat analysis and a way to detect fungal proteins in household dust using fibers made from wheat flour.",
      papers: ["10.1016/j.snb.2024.136859", "10.1016/j.jaci.2025.12.685", "10.1016/j.jelechem.2024.118301"]
    }
  };
  const byDoi = doi => publications.find(p => p.doi === doi);
  const selected = Object.values(areas).map(area => byDoi(area.papers[0]));
  list.replaceChildren(...selected.sort((a, b) => b.year - a.year).map(renderPaper));
  const dialog = document.querySelector("dialog");
  document.querySelectorAll(".area").forEach(button => {
    button.addEventListener("click", () => {
      const area = areas[button.dataset.area];
      dialog.querySelector("h2").textContent = area.title;
      dialog.querySelector("p").textContent = area.description;
      dialog.querySelector(".related").replaceChildren(...area.papers.map(doi => publicationLink(byDoi(doi))));
      dialog.showModal();
    });
  });
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
  });
}
