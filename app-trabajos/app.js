const PROJECTS = [
  { id: 68, name: "Frigofe", detail: "Catálogo y sitio institucional de materiales y equipos de refrigeración y aire acondicionado en Rosario, desde 1987.", category: "Institucional", url: "https://frigofe.onrender.com", hosting: "render" },
  { id: 67, name: "Rua Chaky", detail: "Sitio de ponchos artesanales argentinos hechos en Belén, Catamarca, con foco en tradición textil e identidad.", category: "E-commerce", url: "https://rua-chaky.onrender.com", hosting: "render" },
  { id: 66, name: "Astillero San Isidro", detail: "Landing de embarcaciones en Beccar: lanchas, cruceros y semirrígidos con presentación de servicios y consultas.", category: "Institucional", url: "https://astillerosanisidro.onrender.com", hosting: "render" },
  { id: 65, name: "DECO-PRO S.A.", detail: "Sitio de ingeniería en restauración, pintura e impermeabilización para industrias, consorcios y edificios.", category: "Institucional", url: "https://deco-pro-sa.onrender.com", hosting: "render" },
  { id: 64, name: "Ebook Pro", detail: "Landing para la venta de un eBook de metodologías de comercio electrónico, orientada a consultas y conversión.", category: "Landing", url: "https://ebook-pro-landing.onrender.com", hosting: "render" },
  { id: 63, name: "Fábrica Pablo", detail: "Catálogo de prepizzas, pizzas y empanadas congeladas para supermercados, autoservicios y distribuidores.", category: "Institucional", url: "https://fabrica-pablo.onrender.com", hosting: "render" },
  { id: 62, name: "Fardella S.A.", detail: "Sitio mayorista de bicicletas, cámaras, cubiertas, transmisión y accesorios para bicicleterías.", category: "E-commerce", url: "https://fardella-sa.onrender.com", hosting: "render" },
  { id: 61, name: "Frágata Representaciones", detail: "Catálogo de insumos veterinarios y productos para el campo, con atención mayorista y asesoramiento.", category: "Institucional", url: "https://fragata-representaciones.onrender.com", hosting: "render" },
  { id: 60, name: "KOS Control", detail: "Presentación de servicios de control, admisión, permanencia, seguridad y prevención para eventos y espacios.", category: "Institucional", url: "https://kascap.onrender.com", hosting: "render" },
  { id: 59, name: "La Revancha", detail: "Prototipo de truco argentino online con mesas y experiencia de juego para distintos niveles.", category: "Plataforma", url: "https://la-revancha-truco.onrender.com", hosting: "render" },
  { id: 58, name: "Mapale", detail: "Sitio de desarrolladora y constructora con más de 50 años de trayectoria en CABA, Pilar y Canning.", category: "Institucional", url: "https://mapale.onrender.com", hosting: "render" },
  { id: 57, name: "Navychem", detail: "Soluciones para la operación marítima: químicos navales, limpieza y tratamiento de agua.", category: "Institucional", url: "https://navychem.onrender.com", hosting: "render" },
  { id: 56, name: "Portfolio Nicolás Gómez", detail: "Portfolio profesional de desarrollo web full stack con proyectos, experiencia y vías de contacto.", category: "Landing", url: "https://portfolio-wvoh.onrender.com", hosting: "render" },
  { id: 55, name: "PTAR Argentina", detail: "Sitio de participación ciudadana, formación y proyectos comunitarios para transformar Argentina.", category: "Institucional", url: "https://ptar-argentina.onrender.com", hosting: "render" },
  { id: 54, name: "Pulso Radio", detail: "Experiencia visual de radio online en vivo, con programación y contenidos desde Rosario.", category: "Plataforma", url: "https://pulso-radio.onrender.com", hosting: "render" },
  { id: 53, name: "Ricardo App", detail: "Editor de imágenes para impresión textil con filtros, quitar fondo, efectos de bordado y exportación PNG.", category: "Plataforma", url: "https://ricardo-app.onrender.com", hosting: "render" },
  { id: 52, name: "Manto Rizado Perfecto", detail: "Landing de curso online de peluquería canina de Caro Riquelme, con contenidos teóricos y técnicos.", category: "Landing", url: "https://rizado.onrender.com", hosting: "render" },
  { id: 51, name: "SUJUP", detail: "Sitio de ropa interior para adolescentes en bambú y elastano, con presentación de colecciones y marca.", category: "E-commerce", url: "https://sujup-underwear.onrender.com", hosting: "render" },
  { id: 50, name: "X-TRAFIELDS", detail: "Sitio de arquitectura e infraestructura corporativa y deportiva, con foco en estadios y espacios de alto rendimiento.", category: "Institucional", url: "https://xtrafields-demo.onrender.com", hosting: "render" },
  { id: 49, name: "Ofertas San Rafael", detail: "Guía comercial local para descubrir negocios, ofertas y servicios de San Rafael.", category: "Plataforma", url: "https://guia-comercial-local.onrender.com", hosting: "render" },
  { id: 48, name: "Clara Ruther Art", detail: "Portfolio de obra y trayectoria artística con galerías y presentación visual.", category: "Landing", url: "https://clara-ruther-art.onrender.com", hosting: "render" },
  { id: 47, name: "Job Application", detail: "Plataforma de empleo para candidatos, empresas y administradores: ofertas, postulaciones, filtros, perfiles y panel de gestión.", category: "Plataforma", url: "https://job-application-wp7u.onrender.com", hosting: "render" },
  { id: 45, name: "Saúl Guitars", detail: "Catálogo de guitarras con galerías, consultas y panel de gestión.", category: "E-commerce", url: "https://saulguitars.com.ar" },
  { id: 44, name: "Repipi", detail: "Tienda online de indumentaria infantil desarrollada en Tiendanube.", category: "E-commerce", url: "https://repipi.com.ar" },
  { id: 43, name: "Transesco S.A.", detail: "Sitio institucional de logística fluvial y comercio exterior.", category: "Institucional", url: "https://transesco.com" },
  { id: 42, name: "SS Pack", detail: "Sitio institucional de máquinas envasadoras Flow Pack.", category: "Institucional", url: "https://sspack.com.ar" },
  { id: 41, name: "Rosaura Tarot", detail: "Landing de tarot, psicología y videncia natural.", category: "Landing", url: "https://rosauratarot.com.ar" },
  { id: 40, name: "IIDCA Social Club", detail: "Plataforma para encontrar clubes y espacios deportivos.", category: "Plataforma", url: "https://149.34.224.87" },
  { id: 39, name: "Chatbot Zigo Dev", detail: "Chatbot de WhatsApp con centro operativo de atención.", category: "Plataforma", url: "https://chatbot.149.34.224.87.sslip.io" },
  { id: 38, name: "BJ Automotores", detail: "Landing para compra de autos chocados, con deuda o fuera de uso.", category: "Landing", url: "https://bjautomotores.com.ar" },
  { id: 37, name: "Sofía Tarot", detail: "Landing de tarot, lecturas y orientación espiritual.", category: "Landing", url: "https://sofiatarot.com.ar" },
  { id: 36, name: "Mentes Modernas", detail: "Sitio para un estudio creativo de contenido y marketing.", category: "Landing", url: "https://mentestudio.com.ar" },
  { id: 35, name: "Brumma", detail: "Tienda online de espumas saborizadas, jarabes y kits para bebidas.", category: "E-commerce", url: "https://brumma.ar" },
  { id: 34, name: "Armentia Propiedades", detail: "Landing inmobiliaria con buscador y panel de administración.", category: "Plataforma", url: "https://armentiapropiedades.com" },
  { id: 33, name: "VIALCO", detail: "Sitio institucional para administración profesional de consorcios.", category: "Institucional", url: "https://vialco.site/" },
  { id: 32, name: "Scorpions", detail: "Tienda online de indumentaria masculina desarrollada desde cero.", category: "E-commerce", url: "https://scorpions-indu.com", previewUrl: "https://scorpions-preview.onrender.com" },
  { id: 31, name: "MG Seguridad", detail: "Sitio institucional para servicios de seguridad y control.", category: "Institucional", url: "https://mg-seguridad.onrender.com", hosting: "render" },
  { id: 30, name: "KOS Limpieza", detail: "Sitio institucional de mantenimiento y limpieza profesional.", category: "Institucional", url: "https://koslimpieza.com.ar", previewUrl: "https://kos-limpieza.onrender.com" },
  { id: 29, name: "NetSalud Natural", detail: "Tienda online en Shopify para productos de salud natural.", category: "E-commerce", url: "https://netsaludnatural.com.ar", previewUrl: "https://netsal-preview.onrender.com" },
  { id: 28, name: "EXVER Fachadas", detail: "Sitio institucional de mantenimiento y trabajos en altura.", category: "Institucional", url: "https://exverfachadas.com.ar/" },
  { id: 27, name: "Buenos Aires Refrigeración", detail: "Landing para servicio técnico de refrigeración con turnos online.", category: "Landing", url: "https://refrigeravilndigital.site" },
  { id: 26, name: "Suriosidd", detail: "Landing institucional con chatbot integrado.", category: "Landing", url: "https://suriosidd.com" },
  { id: 25, name: "Andrea Alkalay", detail: "Portfolio web para artista visual.", category: "Landing", url: "https://andrealkalay.com" },
  { id: 24, name: "Pacha Purum", detail: "Tienda online de láminas vegetales desarrollada desde cero.", category: "E-commerce", url: "https://pachapurum.com", previewUrl: "https://pacha-purum-preview.onrender.com" },
  { id: 23, name: "Renovables Pro", detail: "Sitio institucional de ingeniería y soluciones de energía solar.", category: "Institucional", url: "https://renovablespro.com.ar" },
  { id: 19, name: "Kadima Salud", detail: "Sitio institucional para consultoría en salud.", category: "Institucional", url: "https://kadimasalud.com.ar" },
  { id: 20, name: "Cultura Animal", detail: "Tienda de cursos de peluquería canina.", category: "E-commerce", url: "http://culturaanimal.com.ar" },
  { id: 21, name: "Metal Santiago", detail: "E-commerce de ferretería y construcción.", category: "E-commerce", url: "https://ferreteriametalsantiago.com" },
  { id: 22, name: "Voyage Turismo", detail: "Plataforma de viajes, paquetes y experiencias.", category: "Plataforma", url: "https://voyage-turismo.onrender.com", hosting: "render" },
  { id: 0, name: "AutoZona", detail: "Clasificados de autos con publicaciones y contacto directo.", category: "Plataforma", url: "https://autozonaclasificados.com", previewUrl: "https://autozona-client-preview.onrender.com" },
  { id: 1, name: "BLAK", detail: "Presupuestador, reservas y panel de gestión.", category: "Plataforma", url: "https://blak.com.ar" },
  { id: 2, name: "BDSC Hockey", detail: "Gestión de equipos, horarios y recursos deportivos.", category: "Plataforma", url: "https://coordinacionhockey.com.ar" },
  { id: 3, name: "CETRIP", detail: "Sitio institucional con panel autoadministrable.", category: "Plataforma", url: "https://cetrip.com.ar" },
  { id: 5, name: "LG Propiedades", detail: "Portal inmobiliario con gestión de propiedades.", category: "Plataforma", url: "https://lauragutierrezpropiedades.com.ar" },
  { id: 6, name: "Seguros Timbúes", detail: "Cotizador de seguros y panel de administración.", category: "Plataforma", url: "https://segurostimbues.com" },
  { id: 7, name: "PASAlert", detail: "Sistema de gestión de pólizas para brokers.", category: "Plataforma", url: "https://pasalert.com/dashboard" },
  { id: 8, name: "Professionals at Home", detail: "Portal de empleo y reclutamiento online.", category: "Plataforma", url: "https://professionalsathome.com" },
  { id: 9, name: "Viandas Chaneton", detail: "Catálogo de viandas con menú y panel de gestión.", category: "Plataforma", url: "https://viandaschaneton.com.ar", previewUrl: "https://viandas-chaneton-preview.onrender.com" },
  { id: 10, name: "GONELAKE", detail: "Tienda online para marca de ropa.", category: "E-commerce", url: "https://gonelake.vercel.app" },
  { id: 11, name: "Inesina Solar", detail: "E-commerce de energía solar en WordPress.", category: "E-commerce", url: "https://inesinasolar.com" },
  { id: 15, name: "G&G Apartments", detail: "Landing de alquiler turístico con reservas.", category: "Landing", url: "https://ggapartments.com.ar" },
  { id: 16, name: "AD Seguros", detail: "Landing de seguros con cotizador online.", category: "Landing", url: "https://ad-seguros.com.ar" },
  { id: 17, name: "Techno Solis", detail: "Sitio corporativo de soluciones de energía solar.", category: "Institucional", url: "https://technosolis.com.ar" },
  { id: 18, name: "GM Comex", detail: "Sitio corporativo de comercio exterior.", category: "Institucional", url: "https://gmcomex.ar" },
];

const RUBRO_IDS = {
  "Inmobiliaria": [34, 33, 58, 5, 15],
  "Seguros": [6, 7, 16],
  "Gastronomía": [63, 35, 9],
  "Salud y bienestar": [41, 37, 29, 19, 3],
  "Moda": [67, 51, 44, 10, 32],
  "Automotor": [0, 38],
  "Turismo": [22, 15],
  "Educación": [64, 52, 20, 3],
  "Industria": [68, 66, 65, 62, 61, 57, 50, 43, 42, 28, 23, 21, 17, 18, 11],
  "Servicios": [60, 31, 30, 27, 1, 33, 28, 65, 8, 47, 49, 55],
  "Tecnología": [39, 40, 59, 53, 47, 49, 7, 8, 2, 0, 26],
  "Arte y cultura": [48, 25, 24, 36, 54, 56, 45, 64],
  "Deporte": [40, 2, 59, 62, 50],
  "Mascotas": [20, 52, 61],
};
const FILTERS = ["Todos", "E-commerce", ...Object.keys(RUBRO_IDS), "Render"];

function rubrosFor(project) {
  const rubros = project.category === "E-commerce" ? ["E-commerce"] : [];
  for (const [rubro, ids] of Object.entries(RUBRO_IDS)) {
    if (ids.includes(project.id)) rubros.push(rubro);
  }
  return rubros;
}

const STORAGE_KEY = "zigodev-selected-projects";
const EMPTY_MESSAGE = "Elegí uno o más trabajos y el mensaje va a aparecer acá.";

const elements = {
  list: document.querySelector("#project-list"),
  filters: document.querySelector("#category-filters"),
  search: document.querySelector("#project-search"),
  count: document.querySelector("#selected-count"),
  clear: document.querySelector("#clear-selection"),
  preview: document.querySelector("#message-preview"),
  copy: document.querySelector("#copy-message"),
  whatsapp: document.querySelector("#open-whatsapp"),
  emptyResults: document.querySelector("#empty-results"),
  toast: document.querySelector("#toast"),
  availability: document.querySelector("#availability-note"),
};

let activeCategory = "Todos";
let selectedIds = loadSelection();
let projectStatuses = {};
let statusReady = false;
let toastTimer;

function applyStatuses(data) {
  projectStatuses = data.projects || {};
  const unavailableIds = new Set(PROJECTS.filter((project) => projectStatuses[project.id]?.state === "issue" && !project.previewUrl).map((project) => project.id));
  let selectionChanged = false;
  unavailableIds.forEach((id) => {
    if (selectedIds.delete(id)) selectionChanged = true;
  });
  if (selectionChanged) saveSelection();
  renderProjects();
  updateMessage();
}

async function loadStatuses() {
  let hasSnapshot = false;
  try {
    const saved = await fetch("../data/project-status.json", { cache: "no-store" });
    if (saved.ok) {
      applyStatuses(await saved.json());
      hasSnapshot = true;
      statusReady = true;
      elements.availability.textContent = "Mostrando último estado disponible; iniciando una revisión nueva…";
      updateMessage();
    }
  } catch {
    // Continue with the live check.
  }

  try {
    const endpoint = "https://zigodev-status.onrender.com/api/project-status";
    const live = await fetch(endpoint, { cache: "no-store" });
    if (!live.ok) throw new Error("No se pudo comprobar el estado");
    let result = await live.json();
    applyStatuses(result);
    statusReady = true;
    updateMessage();
    let polls = 0;
    while (result.checking && polls < 24) {
      elements.availability.textContent = "Actualizando disponibilidad… Los dominios caídos con preview se pueden compartir por Render.";
      await new Promise((resolve) => window.setTimeout(resolve, 5000));
      const response = await fetch(`${endpoint}/result`, { cache: "no-store" });
      if (!response.ok) throw new Error("No se pudo completar el chequeo");
      result = await response.json();
      applyStatuses(result);
      polls += 1;
    }
    const unavailableCount = PROJECTS.filter((project) => projectStatuses[project.id]?.state === "issue").length;
    elements.availability.textContent = result.checking
      ? "La revisión sigue en curso. Se muestra el último estado disponible."
      : unavailableCount
        ? `${unavailableCount} dominios requieren revisión. Los que tienen preview se pueden compartir por Render.`
        : "Disponibilidad actualizada.";
  } catch {
    elements.availability.textContent = hasSnapshot
      ? "No se pudo actualizar ahora. Se muestra el último estado disponible."
      : "No se pudo comprobar la disponibilidad. Volvé a cargar la página antes de compartir.";
  }
  updateMessage();
}

function loadSelection() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(stored)) return new Set();
    const validIds = new Set(PROJECTS.map((project) => project.id));
    return new Set(stored.filter((id) => validIds.has(id)));
  } catch {
    return new Set();
  }
}

function saveSelection() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...selectedIds]));
}

function normalizeText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function visibleProjects() {
  const term = normalizeText(elements.search.value.trim());
  return PROJECTS.filter((project) => {
    const matchesCategory = activeCategory === "Todos" || (activeCategory === "Render" ? project.hosting === "render" : rubrosFor(project).includes(activeCategory));
    const haystack = normalizeText(`${project.name} ${project.detail} ${rubrosFor(project).join(" ")}`);
    return matchesCategory && (!term || haystack.includes(term));
  });
}

function renderFilters() {
  elements.filters.innerHTML = FILTERS
    .map((category) => {
      const count = category === "Todos" ? PROJECTS.length : PROJECTS.filter((project) => category === "Render" ? project.hosting === "render" : rubrosFor(project).includes(category)).length;
      return `<button class="filter-button${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}">${category} · ${count}</button>`;
    })
    .join("");
}

function renderProjects() {
  const projects = visibleProjects();
  elements.emptyResults.hidden = projects.length > 0;
  elements.list.innerHTML = projects
    .map((project, index) => {
      const checked = selectedIds.has(project.id);
      const unavailable = projectStatuses[project.id]?.state === "issue";
      const shareable = !unavailable || Boolean(project.previewUrl);
      return `
        <div class="project-option${checked ? " is-selected" : ""}${unavailable ? " is-unavailable" : ""}${unavailable && shareable ? " has-preview" : ""}${project.hosting === "render" ? " is-render" : ""}" style="animation-delay:${Math.min(index * 25, 250)}ms">
          <label class="project-choice">
            <input type="checkbox" value="${project.id}" ${checked ? "checked" : ""} ${shareable ? "" : "disabled"} />
            <span class="custom-check" aria-hidden="true">
              <svg viewBox="0 0 20 20"><path d="m4 10 4 4 8-9" /></svg>
            </span>
            <span class="project-info">
              <span class="project-name" title="${project.name}">${project.name}</span>
              <span class="project-detail">${project.detail}</span>
              ${project.hosting === "render" ? '<span class="project-hosting" title="Alojado en Render, sin dominio propio">Render</span>' : ""}
              ${unavailable ? '<span class="project-warning">Dominio caído</span>' : ""}
            </span>
          </label>
          <span class="project-links">
            ${unavailable && project.previewUrl ? `<a class="project-preview-link" href="${project.previewUrl}" target="_blank" rel="noopener noreferrer" aria-label="Abrir preview de ${project.name} en Render" title="Abrir preview en Render">Preview</a>` : ""}
            <a class="project-open-link" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${project.name} en otra pestaña" title="Abrir dominio original">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M13 5h6v6M19 5l-9 9M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>
            </a>
          </span>
        </div>`;
    })
    .join("");
}

function selectedProjects() {
  return PROJECTS.filter((project) => selectedIds.has(project.id) && (projectStatuses[project.id]?.state !== "issue" || project.previewUrl));
}

function buildMessage() {
  const projects = selectedProjects();
  if (!projects.length) return "";

  const items = projects.map((project) => {
    const viaPreview = projectStatuses[project.id]?.state === "issue" && project.previewUrl;
    return `• *${project.name}* — ${project.detail}${viaPreview ? " (vista previa en Render)" : ""}\n${viaPreview ? project.previewUrl : project.url}`;
  });
  return `${items.join("\n")}\n\nMás en zigodev.com.ar`;
}

function updateMessage() {
  const message = buildMessage();
  const total = selectedIds.size;

  elements.count.textContent = total;
  elements.clear.disabled = total === 0;
  elements.copy.disabled = total === 0 || !statusReady;
  elements.preview.textContent = message || EMPTY_MESSAGE;
  elements.preview.classList.toggle("is-empty", !message);

  if (message && statusReady) {
    elements.whatsapp.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    elements.whatsapp.classList.remove("is-disabled");
    elements.whatsapp.removeAttribute("aria-disabled");
    elements.whatsapp.tabIndex = 0;
  } else {
    elements.whatsapp.href = "#";
    elements.whatsapp.classList.add("is-disabled");
    elements.whatsapp.setAttribute("aria-disabled", "true");
    elements.whatsapp.tabIndex = -1;
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 1800);
}

async function copyMessage() {
  if (!statusReady) return;
  const message = buildMessage();
  if (!message) return;

  try {
    await navigator.clipboard.writeText(message);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = message;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  const label = elements.copy.querySelector("span");
  label.textContent = "¡Copiado!";
  showToast("Mensaje copiado");
  window.setTimeout(() => {
    label.textContent = "Copiar mensaje";
  }, 1600);
}

elements.list.addEventListener("change", (event) => {
  const checkbox = event.target.closest('input[type="checkbox"]');
  if (!checkbox || checkbox.disabled) return;

  const id = Number(checkbox.value);
  checkbox.checked ? selectedIds.add(id) : selectedIds.delete(id);
  checkbox.closest(".project-option").classList.toggle("is-selected", checkbox.checked);
  saveSelection();
  updateMessage();
});

elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProjects();
});

elements.search.addEventListener("input", renderProjects);

elements.clear.addEventListener("click", () => {
  selectedIds.clear();
  saveSelection();
  renderProjects();
  updateMessage();
});

elements.copy.addEventListener("click", copyMessage);

elements.whatsapp.addEventListener("click", (event) => {
  if (!statusReady || !buildMessage()) event.preventDefault();
});

renderFilters();
renderProjects();
updateMessage();
loadStatuses();
