import { course, weeks } from "./mait-data.js";

const base = (document.body.dataset.base || "").replace(/\/$/, "");
const page = document.body.dataset.page || "home";
const app = document.getElementById("app");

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

function renderNav(active = "") {
  return `
    <nav class="navbar navbar-expand-lg sticky-top navbar-dark">
      <div class="container py-1">
        <a class="navbar-brand fw-bold" href="${joinBase("index.html")}">
          <strong>MAIT</strong> / Gerencia Agil de Proyectos
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <div class="navbar-nav ms-auto gap-lg-2">
            <a class="nav-link ${active === "home" ? "active" : ""}" href="${joinBase("index.html")}">Inicio</a>
            <a class="nav-link ${active === "weeks" ? "active" : ""}" href="${joinBase("semanas/index.html")}">Semanas</a>
            <a class="nav-link" href="${joinBase("07_infografias/index.html")}">Catalogo</a>
          </div>
        </div>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="container py-4 pb-5">
      <div class="d-flex flex-column flex-lg-row justify-content-between gap-3 border-top border-secondary pt-3">
        <div class="footer-note">
          Material versionado por semanas, temas e infografias. Cada pieza conserva su imagen y su resumen.
        </div>
        <div class="footer-note">
          Pensado para publicar en GitHub Pages con Bootstrap y carouseles.
        </div>
      </div>
    </footer>
  `;
}

function renderHero(title, subtitle, description, actions = []) {
  return `
    <section class="hero p-4 p-lg-5 mb-4">
      <div class="row align-items-center g-4 position-relative">
        <div class="col-lg-8">
          <div class="hero-kicker mb-3">Repositorio de contexto academico</div>
          <h1 class="display-5 fw-bold mb-3">${title}</h1>
          <div class="mb-3" style="color: var(--accent-3); font-weight: 700;">${subtitle}</div>
          <p class="lead hero-copy mb-4">${description}</p>
          <div class="d-flex flex-wrap gap-2">
            ${actions
              .map(
                (action) =>
                  `<a class="btn ${action.primary ? "btn-accent" : "btn-outline-soft"} btn-lg" href="${action.href}">${action.label}</a>`
              )
              .join("")}
          </div>
        </div>
        <div class="col-lg-4">
          <div class="glass glass-strong p-4">
            <div class="section-label mb-2">Estado actual</div>
            <div class="d-grid gap-3">
              <div class="badge-soft">
                <span class="mini-pill">Curso</span>
                <span>${course.subtitle}</span>
              </div>
              <div class="badge-soft">
                <span class="mini-pill">Semanas</span>
                <span>${weeks.length} registrada(s)</span>
              </div>
              <div class="badge-soft">
                <span class="mini-pill">Versiones</span>
                <span>PNG por tema</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderHome() {
  const week = weeks[0];
  app.innerHTML = `
    ${renderNav("home")}
    <main class="container py-4 py-lg-5">
      ${renderHero(
        course.title,
        course.subtitle,
        course.description,
        [
          { label: "Ver semanas", href: joinBase("semanas/index.html"), primary: true },
          { label: "Abrir catalogo", href: joinBase("07_infografias/index.html"), primary: false },
        ]
      )}

      <section class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-number">${weeks.length}</div>
            <div class="stat-label">Semanas organizadas para publicar</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-number">${countThemes(week)}</div>
            <div class="stat-label">Temas agrupados en la semana 1</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card">
            <div class="stat-number">${countInfographics(week)}</div>
            <div class="stat-label">Infografias publicadas en la primera entrega</div>
          </div>
        </div>
      </section>

      <section class="glass p-4 p-lg-5 mb-4">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <div class="section-label mb-2">Ruta de trabajo</div>
            <h2 class="h1 mb-2">La informacion no queda embutida: se publica por semana y por tema</h2>
            <p class="mb-0" style="color: var(--muted);">
              El repositorio conserva los contextos y las piezas visuales en carpetas versionadas.
              La web solo presenta la vista navegable para estudiantes y revisiones rapidas.
            </p>
          </div>
          <a class="btn btn-outline-soft" href="${joinBase("semanas/semana_01/index.html")}">Ir a semana 1</a>
        </div>
        <div class="row g-3">
          ${week.themes
            .map(
              (theme) => `
                <div class="col-md-6 col-xl-4">
                  <div class="theme-card h-100">
                    <div class="card-body">
                      <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
                        <div>
                          <div class="section-label mb-2">Tema</div>
                          <h3 class="h4 mb-1">${theme.title}</h3>
                        </div>
                        <span class="badge theme-badge rounded-pill">${theme.slides.length} piezas</span>
                      </div>
                      <p class="theme-summary mb-3">${theme.summary}</p>
                      <div class="d-flex flex-wrap gap-2">
                        <a class="btn btn-sm btn-accent" href="${joinBase("semanas/semana_01/index.html")}#${theme.id}">Ver tema</a>
                      </div>
                    </div>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="glass p-4 p-lg-5">
        <div class="section-label mb-2">Siguiente paso</div>
        <div class="row g-4 align-items-center">
          <div class="col-lg-8">
            <h2 class="h1 mb-3">Listo para seguir ampliando semanas, talleres y lecturas</h2>
            <p class="mb-0" style="color: var(--muted);">
              La estructura ya separa contexto, infografias y entregables. Cuando agregues la semana 2,
              solo hay que sumar su carpeta, su contexto y su pagina dentro del mismo esquema.
            </p>
          </div>
          <div class="col-lg-4">
            <div class="roadmap">
              <div class="roadmap-step mb-3">
                <div class="fw-semibold">Semana 1</div>
                <div style="color: var(--muted);">Publicada y navegable.</div>
              </div>
              <div class="roadmap-step mb-3">
                <div class="fw-semibold">Semanas futuras</div>
                <div style="color: var(--muted);">Se agregan sin romper el sitio.</div>
              </div>
              <div class="roadmap-step">
                <div class="fw-semibold">GitHub Pages</div>
                <div style="color: var(--muted);">Solo requiere subir el repo.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

function renderWeeksHub() {
  const weekTabs = weeks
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

  const weekPanels = weeks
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
    ${renderNav("weeks")}
    <main class="container py-4 py-lg-5">
      ${renderHero(
        "Semanas del curso",
        "Una pestaña por semana",
        "Cada pestaña concentra los temas de una semana y despliega, dentro de cada tema, su carrusel de infografias con el resumen debajo de cada imagen.",
        [
          { label: "Volver al inicio", href: joinBase("index.html"), primary: true },
          { label: "Abrir semana 1", href: joinBase("semanas/semana_01/index.html"), primary: false },
        ]
      )}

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

function renderWeekBody(week) {
  return `
    <section class="row g-3 align-items-stretch mb-4">
      <div class="col-lg-8">
        <div class="stat-card h-100">
          <div class="section-label mb-2">Semana disponible</div>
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
          <div class="section-label mb-2">Mecanica</div>
          <ul class="mb-0 ps-3" style="color: var(--muted);">
            <li>Una pestaña por semana.</li>
            <li>Cada tematica contiene su carrusel.</li>
            <li>Cada infografia muestra su resumen debajo.</li>
            <li>La navegacion se mantiene dentro de la misma pagina.</li>
          </ul>
        </div>
      </div>
    </section>

    <div class="d-grid gap-4">
      ${week.themes.map((theme) => renderTheme(theme, week)).join("")}
    </div>
  `;
}

function renderSlide(slide, index, theme) {
  return `
    <div class="carousel-item ${index === 0 ? "active" : ""}">
      <div class="row g-4">
        <div class="col-12">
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
            <div class="section-label mb-2">Resumen</div>
            <p class="slide-summary mb-4">${slide.summary}</p>
            <ul class="mb-0 ps-3 slide-copy">
              ${slide.points.map((point) => `<li class="mb-2">${point}</li>`).join("")}
            </ul>
          </div>
        </div>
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

function renderWeek() {
  const weekId = document.body.dataset.week || weeks[0].id;
  const week = weeks.find((item) => item.id === weekId) || weeks[0];

  app.innerHTML = `
    ${renderNav()}
    <main class="container py-4 py-lg-5">
      ${renderHero(
        `${week.title} en detalle`,
        "Tema y carruseles en una sola vista",
        week.overview,
        [
          { label: "Volver al hub", href: joinBase("semanas/index.html"), primary: true },
          { label: "Ir al inicio", href: joinBase("index.html"), primary: false },
        ]
      )}
      ${renderWeekBody(week)}
    </main>
    ${renderFooter()}
  `;
}

function renderCatalog() {
  const allThemes = weeks.flatMap((week) =>
    week.themes.map((theme) => ({
      week,
      theme,
    }))
  );

  app.innerHTML = `
    ${renderNav()}
    <main class="container py-4 py-lg-5">
      ${renderHero(
        "Catalogo de infografias",
        "Vista rapida de todo el material publicado",
        "Este catalogo concentra cada tema con acceso directo a su pagina de semana y a la vista de su contenido. Es una capa de acceso rapido para revisar versiones y compartir enlaces.",
        [
          { label: "Volver al inicio", href: joinBase("index.html"), primary: true },
          { label: "Ver semana 1", href: joinBase("semanas/semana_01/index.html"), primary: false },
        ]
      )}

      <section class="row g-3">
        ${allThemes
          .map(
            ({ week, theme }) => `
              <div class="col-md-6 col-xl-4">
                <article class="theme-card h-100">
                  <div class="card-body d-flex flex-column">
                    <div class="section-label mb-2">${week.title}</div>
                    <h2 class="h4 mb-2">${theme.title}</h2>
                    <p class="theme-summary mb-3">${theme.summary}</p>
                    <div class="d-flex flex-wrap gap-2 mt-auto">
                      <a class="btn btn-sm btn-accent" href="${joinBase(`semanas/${week.id}/index.html`)}#${theme.id}">Abrir tema</a>
                    </div>
                  </div>
                </article>
              </div>
            `
          )
          .join("")}
      </section>
    </main>
    ${renderFooter()}
  `;
}

if (page === "weeks") {
  renderWeeksHub();
} else if (page === "week") {
  renderWeek();
} else if (page === "catalog") {
  renderCatalog();
} else {
  renderHome();
}
