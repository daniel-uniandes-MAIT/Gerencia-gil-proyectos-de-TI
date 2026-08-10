import { course, weeks } from "./mait-data.js";

const base = (document.body.dataset.base || "").replace(/\/$/, "");
const app = document.getElementById("app");
const totalWeeks = 8;

function joinBase(path) {
  return base ? `${base}/${path}` : path;
}

function countInfographics(week) {
  return week.themes.reduce((total, theme) => total + theme.slides.length, 0);
}

function countThemes(week) {
  return week.themes.length;
}

function countContextFiles(week) {
  return week.themes.reduce((total, theme) => total + theme.context.length, 0);
}

function buildWeeksModel() {
  const byNumber = new Map(weeks.map((week) => [week.number, week]));

  return Array.from({ length: totalWeeks }, (_, index) => {
    const number = index + 1;
    const existing = byNumber.get(number);

    if (existing) {
      return existing;
    }

    return {
      id: `semana_0${number}`,
      number,
      title: `Semana ${number}`,
      subtitle: "Contenido pendiente",
      status: "Pendiente",
      path: `semanas/semana_0${number}/`,
      overview: "Esta semana todavía no tiene contenido cargado en el repositorio.",
      themes: [],
    };
  });
}

function renderNav() {
  return `
    <nav class="navbar navbar-expand-lg sticky-top navbar-dark">
      <div class="container py-1">
        <span class="navbar-brand fw-bold">
          <strong>MAIT</strong> / Gerencia Agil de Proyectos
        </span>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="container py-4 pb-5">
      <div class="d-flex flex-column flex-lg-row justify-content-between gap-3 border-top border-secondary pt-3">
        <div class="footer-note">Vista única por semanas, temas e infografías.</div>
        <div class="footer-note">Cada tema abre su carrusel y cada infografía muestra su descripción debajo.</div>
      </div>
    </footer>
  `;
}

function renderHero() {
  const weeksModel = buildWeeksModel();
  const loadedWeeks = weeks.filter((week) => week.themes.length > 0).length;

  return `
    <section class="hero p-4 p-lg-5 mb-4">
      <div class="row align-items-center g-4 position-relative">
        <div class="col-lg-8">
          <div class="hero-kicker mb-3">Repositorio de contexto academico</div>
          <h1 class="display-5 fw-bold mb-3">${course.title}</h1>
          <div class="mb-3" style="color: var(--accent-3); font-weight: 700;">${course.subtitle}</div>
          <p class="lead hero-copy mb-0">${course.description}</p>
        </div>
        <div class="col-lg-4">
          <div class="glass glass-strong p-4">
            <div class="section-label mb-2">Estado actual</div>
            <div class="d-grid gap-3">
              <div class="badge-soft">
                <span class="mini-pill">Semanas</span>
                <span>${weeksModel.length} pestañas</span>
              </div>
              <div class="badge-soft">
                <span class="mini-pill">Cargadas</span>
                <span>${loadedWeeks} con contenido</span>
              </div>
              <div class="badge-soft">
                <span class="mini-pill">Temas</span>
                <span>${weeks.reduce((total, week) => total + countThemes(week), 0)}</span>
              </div>
              <div class="badge-soft">
                <span class="mini-pill">Infografias</span>
                <span>${weeks.reduce((total, week) => total + countInfographics(week), 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSlide(slide, index, theme) {
  return `
    <div class="carousel-item ${index === 0 ? "active" : ""}">
      <div class="stat-card h-100">
        <div class="d-flex justify-content-between gap-3 mb-3">
          <div>
            <div class="section-label mb-2">Infografia</div>
            <h3 class="h3 mb-1">${slide.title}</h3>
          </div>
          <span class="badge theme-badge rounded-pill">${index + 1}/${theme.slides.length}</span>
        </div>
        <div class="infographic-shell mb-3">
          <img class="infographic-image" src="${joinBase(slide.image)}" alt="${slide.title}" loading="lazy">
        </div>
        <div class="section-label mb-2">Descripción</div>
        <p class="slide-summary mb-4">${slide.summary}</p>
        <ul class="mb-0 ps-3 slide-copy">
          ${slide.points.map((point) => `<li class="mb-2">${point}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderTheme(theme, week) {
  const carouselId = `carousel-${week.id}-${theme.id}`;

  return `
    <section class="theme-card mb-4" id="${theme.id}">
      <div class="card-body">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
          <div>
            <div class="section-label mb-2">${week.title}</div>
            <h2 class="h1 mb-2">${theme.title}</h2>
            <p class="theme-summary mb-0">${theme.summary}</p>
          </div>
          <span class="badge theme-badge rounded-pill">${theme.slides.length} infografias</span>
        </div>

        <div id="${carouselId}" class="carousel slide" data-bs-ride="false">
          <div class="carousel-inner">
            ${theme.slides.map((slide, index) => renderSlide(slide, index, theme)).join("")}
          </div>
          ${
            theme.slides.length > 1
              ? `
                <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
                  <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Anterior</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
                  <span class="carousel-control-next-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Siguiente</span>
                </button>
              `
              : ""
          }
        </div>
      </div>
    </section>
  `;
}

function renderWeekBody(week) {
  const themesBlock =
    week.themes.length > 0
      ? `<div class="d-grid gap-4">${week.themes.map((theme) => renderTheme(theme, week)).join("")}</div>`
      : `
        <div class="theme-card">
          <div class="card-body">
            <div class="section-label mb-2">Contenido pendiente</div>
            <h3 class="h4 mb-2">Esta semana todavia no tiene temas cargados</h3>
            <p class="theme-summary mb-0">
              La estructura ya esta lista para recibir sus tematicas, infografias y descripciones.
            </p>
          </div>
        </div>
      `;

  return `
    <section class="row g-3 align-items-stretch mb-4">
      <div class="col-lg-8">
        <div class="stat-card h-100">
          <div class="section-label mb-2">Semana</div>
          <h2 class="h1 mb-3">${week.title}: ${week.subtitle}</h2>
          <p class="mb-4" style="color: var(--muted);">${week.overview}</p>
          <div class="d-flex flex-wrap gap-2">
            <span class="badge-soft"><span class="mini-pill">Temas</span> ${countThemes(week)}</span>
            <span class="badge-soft"><span class="mini-pill">Infografias</span> ${countInfographics(week)}</span>
            <span class="badge-soft"><span class="mini-pill">Recursos</span> ${countContextFiles(week)}</span>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="stat-card h-100">
          <div class="section-label mb-2">Lectura</div>
          <ul class="mb-0 ps-3" style="color: var(--muted);">
            <li>Una pestaña por semana.</li>
            <li>Cada tema contiene un carrusel.</li>
            <li>Cada infografía muestra su descripción debajo.</li>
            <li>Todo vive en una sola pantalla navegable.</li>
          </ul>
        </div>
      </div>
    </section>

    ${themesBlock}
  `;
}

function renderWeeksPage() {
  const weeksModel = buildWeeksModel();
  const weekTabs = weeksModel
    .map(
      (week, index) => `
        <button
          class="nav-link ${index === 0 ? "active" : ""}"
          id="${week.id}-tab"
          data-bs-toggle="tab"
          data-bs-target="#${week.id}-pane"
          type="button"
          role="tab"
          aria-controls="${week.id}-pane"
          aria-selected="${index === 0 ? "true" : "false"}"
        >
          ${week.title}
        </button>
      `
    )
    .join("");

  const weekPanels = weeksModel
    .map(
      (week, index) => `
        <div
          class="tab-pane fade ${index === 0 ? "show active" : ""}"
          id="${week.id}-pane"
          role="tabpanel"
          aria-labelledby="${week.id}-tab"
          tabindex="0"
        >
          ${renderWeekBody(week)}
        </div>
      `
    )
    .join("");

  app.innerHTML = `
    ${renderNav()}
    <main class="container py-4 py-lg-5">
      ${renderHero()}
      <section class="glass p-3 p-lg-4 mb-4">
        <ul class="nav week-tabs nav-tabs gap-2" id="weekTabs" role="tablist">
          ${weekTabs}
        </ul>
        <div class="tab-content pt-4">
          ${weekPanels}
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

renderWeeksPage();
