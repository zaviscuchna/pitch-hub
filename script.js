const projects = [
  {
    name: "Agnes Cafe JH",
    summary:
      "Statický prezentační web kavárny s live GitHub Pages verzí. Použitý jako první pitch a klientská nabídka.",
    artwork: "agnes",
    kind: "Web",
    architecture: "Statický",
    product: "Pitch / landing page",
    commercialStatus: "Zaslaná nabídka",
    projectStatus: "Live",
    liveUrl: "https://zaviscuchna.github.io/agnes-cafe-jh/",
    repoUrl: "https://github.com/zaviscuchna/agnes-cafe-jh",
    tags: ["static", "pitch", "live", "offer-sent"],
  },
  {
    name: "Penzion Bělidlo",
    summary:
      "Samostatný redesign koncept penzionu postavený na veřejném obsahu původního webu. Oddělený repo i Pages link.",
    artwork: "belidlo",
    kind: "Web",
    architecture: "Statický",
    product: "Redesign koncept",
    commercialStatus: "Koncept připraven",
    projectStatus: "Live",
    liveUrl: "https://zaviscuchna.github.io/belidlo-redesign/",
    repoUrl: "https://github.com/zaviscuchna/belidlo-redesign",
    tags: ["static", "pitch", "live"],
  },
];

const filters = [
  { id: "all", label: "Vše" },
  { id: "live", label: "Live" },
  { id: "offer-sent", label: "Zaslaná nabídka" },
  { id: "static", label: "Statické" },
  { id: "pitch", label: "Pitch weby" },
];

const statsGrid = document.querySelector("#stats-grid");
const filterRow = document.querySelector("#filter-row");
const projectsGrid = document.querySelector("#projects-grid");

let activeFilter = "all";

const metricDefinitions = [
  {
    label: "Live weby",
    value: () => projects.filter((project) => project.tags.includes("live")).length,
  },
  {
    label: "Statické weby",
    value: () => projects.filter((project) => project.architecture === "Statický").length,
  },
  {
    label: "Zaslané nabídky",
    value: () => projects.filter((project) => project.commercialStatus === "Zaslaná nabídka").length,
  },
  {
    label: "Celkem pitchů",
    value: () => projects.length,
  },
];

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const getVisibleProjects = () => {
  if (activeFilter === "all") {
    return projects;
  }

  return projects.filter((project) => project.tags.includes(activeFilter));
};

const renderStats = () => {
  statsGrid.innerHTML = metricDefinitions
    .map(
      (metric) => `
        <article class="stat-card">
          <span class="stat-label">${metric.label}</span>
          <strong class="stat-value">${metric.value()}</strong>
        </article>
      `
    )
    .join("");
};

const renderFilters = () => {
  filterRow.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-chip ${filter.id === activeFilter ? "is-active" : ""}" type="button" data-filter="${filter.id}">
          ${filter.label}
        </button>
      `
    )
    .join("");

  filterRow.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      renderFilters();
      renderProjects();
    });
  });
};

const createBadge = (text, className) => `<span class="badge ${className}">${escapeHtml(text)}</span>`;

const renderProjects = () => {
  const visibleProjects = getVisibleProjects();

  projectsGrid.innerHTML = visibleProjects
    .map((project) => {
      const badges = [
        createBadge(project.architecture, project.architecture === "Statický" ? "badge-static" : "badge-app"),
        createBadge(project.product, project.product.includes("Pitch") ? "badge-pitch" : "badge-dashboard"),
        createBadge(project.commercialStatus, project.commercialStatus === "Zaslaná nabídka" ? "badge-sent" : "badge-offer"),
      ].join("");

      return `
        <article class="project-card">
          <div class="card-top">
            <div>
              <p class="eyebrow">Projekt</p>
              <h3 class="project-name">${escapeHtml(project.name)}</h3>
            </div>
            <div class="badge-row">${badges}</div>
          </div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="meta-grid">
            <article class="meta-item">
              <span>Typ</span>
              <strong>${escapeHtml(project.kind)}</strong>
            </article>
            <article class="meta-item">
              <span>Stav pitchu</span>
              <strong>${escapeHtml(project.projectStatus)}</strong>
            </article>
            <article class="meta-item">
              <span>Obchodní stav</span>
              <strong>${escapeHtml(project.commercialStatus)}</strong>
            </article>
          </div>
          <div class="project-art art-${escapeHtml(project.artwork)}"><span></span></div>
          <div class="link-row">
            <a class="project-link primary" href="${project.liveUrl}" target="_blank" rel="noreferrer">Live web</a>
            <a class="project-link" href="${project.repoUrl}" target="_blank" rel="noreferrer">GitHub repo</a>
          </div>
        </article>
      `;
    })
    .join("");
};

renderStats();
renderFilters();
renderProjects();
