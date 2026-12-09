// =====================================================
// Federico Moza — Terminal + 8-Bit Interactive Script
// =====================================================

const translations = {
  es: {
    "nav.about": "./about",
    "nav.skills": "./skills",
    "nav.projects": "./projects",
    "nav.journey": "./career.log",
    "nav.contact": "./contact",

    "hero.status": "PLAYER 1 · OPEN TO WORK",
    "hero.subtitle":
      "Construyo sistemas en la nube, pipelines de datos, dashboards expertos en Power BI y soluciones con IA aplicada. Código limpio, arquitectura real y demos ejecutables directo en el navegador.",
    "hero.ctaProjects": "▶ RUN ./PROJECTS",
    "hero.ctaContact": "✉ ./CONTACT.SH",
    "cli.hint": "Escribe un comando o haz clic",

    "about.title": "ESPECIALIDADES & CLASES",
    "about.hint": "> Haz clic en cada especialidad para desplegar el detalle",
    "about.cloudDesc":
      "Infraestructura reproducible con Terraform, AWS Lambda + SQS + S3, contenedores Docker y pipelines CI/CD en GitHub Actions.",
    "about.dataDesc":
      "Pipelines ETL, auditoría de Data Quality, modelado Star Schema Kimball y analítica avanzada en Power BI con DAX y Power Query M.",
    "about.aiDesc":
      "Asistentes RAG con citas verificables, búsqueda semántica, integración de LLMs y servicios de analítica inteligente con Python.",
    "about.devDesc":
      "APIs REST seguras con FastAPI (Fintech/ledger), pruebas unitarias automatizadas, apps interactivas y código limpio bien documentado.",

    "stack.title": "TECH STACK & STATS",
    "projects.title": "PROYECTOS & DEMOS EN VIVO",
    "projects.previewBtn": "👁 PREVIEW",
    "projects.tryLive": "▶ RUN DEMO",
    "projects.viewRepo": "VIEW REPO →",

    "projects.p9Title": "Real-Time Cloud & AI Pipeline Simulator",
    "projects.p9Desc":
      "Simulador animado en tiempo real de arquitectura AWS (API Gateway → SQS → Lambda → S3 → AI) con picos 3x, Chaos Engineering y logs JSON.",
    "projects.p10Title": "Power BI Enterprise Retail Analytics",
    "projects.p10Desc":
      "Proyecto experto Power BI: Modelo Estrella Kimball, medidas DAX (YoY %, YTD, ABC Pareto), Power Query M, RLS y Dashboard Ejecutivo con inspector DAX.",
    "projects.p7Title": "AWS Cost & FinOps Estimator",
    "projects.p7Desc":
      "Simulador web interactivo para estimar costos mensuales y anuales en AWS (USD y COP), con presets, recomendaciones FinOps y exportación JSON/CSV.",
    "projects.p8Title": "AI Data Explorer & Quality Studio",
    "projects.p8Desc":
      "Estudio interactivo en el navegador para subir o explorar CSV, auditar Data Quality, graficar métricas y consultar insights en lenguaje natural.",
    "projects.p4Title": "Fintech Transactions API",
    "projects.p4Desc":
      "API REST Fintech con FastAPI y ledger SQL: protección de sobregiros, autenticación por API Key, alertas de anomalías financieras y flujo de caja.",
    "projects.p2Title": "AI Knowledge Assistant (RAG)",
    "projects.p2Desc":
      "API REST de Retrieval-Augmented Generation con FastAPI, recuperación TF-IDF por similitud coseno, citas verificables y soporte LLM.",
    "projects.p1Title": "Cloud ETL Data Pipeline",
    "projects.p1Desc":
      "Pipeline ETL en Python que ingesta datos climáticos desde Open-Meteo API, los valida en SQLite con exportación a AWS S3 y analítica SQL.",
    "projects.p6Title": "AWS Serverless Order Processor",
    "projects.p6Desc":
      "Procesador de órdenes orientado a eventos con AWS Lambda, SQS + DLQ y plantilla SAM: idempotencia, fallos parciales y logs JSON.",
    "projects.p5Title": "E-Commerce Data Quality & BI",
    "projects.p5Desc":
      "Motor de calidad de datos con cuarentena de registros sucios, modelo dimensional Star Schema en SQL y KPIs ejecutivos en COP.",
    "projects.p3Title": "AWS IaC Cloud Starter",
    "projects.p3Desc":
      "Infraestructura en AWS con Terraform (VPC, S3 Data Lake cifrado, ECR e IAM mínimo privilegio), microservicio Docker y CI.",

    "journey.title": "TRAYECTORIA, INVESTIGACIÓN Y EDUCACIÓN",
    "journey.t1Date": "Actualidad · Proyectos Independientes",
    "journey.t1Title": "Desarrollo Independiente en Cloud, Data, BI & IA",
    "journey.t1Desc":
      "Diseño, desarrollo y despliegue de proyectos prácticos end-to-end: pipelines ETL, dashboards ejecutivos en Power BI (DAX/M), APIs REST con FastAPI, asistentes RAG, Terraform y arquitecturas Serverless en AWS.",
    "journey.t2Date": "Experiencia · Investigación Aplicada",
    "journey.t2Title": "Semillero de Investigación — Universidad Sergio Arboleda",
    "journey.t2Desc":
      "Participación activa en semillero universitario de investigación, fortaleciendo habilidades en análisis de datos, experimentación aplicada, documentación técnica y trabajo colaborativo.",
    "journey.t3Date": "Formación Académica · Colombia",
    "journey.t3Title": "Universidad Sergio Arboleda",
    "journey.t3Desc":
      "Formación universitaria complementada con especialización práctica en Cloud Engineering (AWS), Data Engineering, Business Intelligence (Power BI) e Inteligencia Artificial Aplicada.",

    "contact.title": "¿CONSTRUIMOS ALGO JUNTOS?",
    "contact.desc":
      "Disponible para oportunidades Junior en Desarrollo, Cloud (AWS), Data Engineering, Power BI e IA (Colombia o remoto). ¡Conectemos!",
    "contact.copy": "📋 COPIAR EMAIL",
    "pet.qDemo": "🚀 Mejor demo",
    "pet.qHire": "💼 Contratar",
    "pet.qPlay": "🎮 Jugar",
    "pet.qSleep": "💤 Dormir",
    "footer.rights": "TERMINAL 8-BIT EDITION · GITHUB PAGES",
    "footer.top": "[↑ TOP]"
  },
  en: {
    "nav.about": "./about",
    "nav.skills": "./skills",
    "nav.projects": "./projects",
    "nav.journey": "./career.log",
    "nav.contact": "./contact",

    "hero.status": "PLAYER 1 · OPEN TO WORK",
    "hero.subtitle":
      "I build cloud systems, data pipelines, expert Power BI dashboards, and applied AI solutions. Clean code, real architecture, and live browser demos.",
    "hero.ctaProjects": "▶ RUN ./PROJECTS",
    "hero.ctaContact": "✉ ./CONTACT.SH",
    "cli.hint": "Type a command or click",

    "about.title": "SPECIALTIES & CLASSES",
    "about.hint": "> Click any specialty card to expand details",
    "about.cloudDesc":
      "Reproducible infrastructure with Terraform, AWS Lambda + SQS + S3, Docker containers, and automated GitHub Actions CI/CD.",
    "about.dataDesc":
      "ETL pipelines, Data Quality audits, Kimball Star Schema modeling, and advanced Power BI analytics with DAX & Power Query M.",
    "about.aiDesc":
      "RAG assistants with verifiable citations, semantic retrieval, LLM API integrations, and intelligent Python analytics services.",
    "about.devDesc":
      "Secure FastAPI REST services (Fintech/ledger), automated unit tests, interactive web apps, and clean documented code.",

    "stack.title": "TECH STACK & STATS",
    "projects.title": "PROJECTS & LIVE DEMOS",
    "projects.previewBtn": "👁 PREVIEW",
    "projects.tryLive": "▶ RUN DEMO",
    "projects.viewRepo": "VIEW REPO →",

    "projects.p9Title": "Real-Time Cloud & AI Pipeline Simulator",
    "projects.p9Desc":
      "Live 60fps AWS + AI streaming simulator (API Gateway → SQS → Lambda → S3 → AI) with 3x traffic spikes, Chaos Engineering & JSON logs.",
    "projects.p10Title": "Power BI Enterprise Retail Analytics",
    "projects.p10Desc":
      "Expert Power BI project: Kimball Star Schema, advanced DAX (YoY %, YTD, ABC Pareto), Power Query M, RLS & live dashboard with DAX inspector.",
    "projects.p7Title": "AWS Cost & FinOps Estimator",
    "projects.p7Desc":
      "Interactive web simulator estimating monthly & annual AWS cloud costs (USD & COP) with presets, FinOps tips & JSON/CSV export.",
    "projects.p8Title": "AI Data Explorer & Quality Studio",
    "projects.p8Desc":
      "Browser-based CSV studio to run Data Quality audits, render grouped charts, and query NL statistical insights.",
    "projects.p4Title": "Fintech Transactions API",
    "projects.p4Desc":
      "Fintech REST API with FastAPI & SQL ledger: overdraft protection, API-key auth, anomaly alerts & cash-flow summaries.",
    "projects.p2Title": "AI Knowledge Assistant (RAG)",
    "projects.p2Desc":
      "RAG REST API built with FastAPI, TF-IDF cosine-similarity search, verifiable citations & optional LLM synthesis.",
    "projects.p1Title": "Cloud ETL Data Pipeline",
    "projects.p1Desc":
      "Python ETL pipeline ingesting live Open-Meteo data into SQLite with optional AWS S3 export and SQL analytics.",
    "projects.p6Title": "AWS Serverless Order Processor",
    "projects.p6Desc":
      "Event-driven AWS Lambda + SQS + DLQ order processor with AWS SAM IaC, idempotency, partial batch failures & JSON logs.",
    "projects.p5Title": "E-Commerce Data Quality & BI",
    "projects.p5Desc":
      "Data quality engine with record quarantine, SQL Star Schema dimensional warehouse, and automated executive BI KPIs.",
    "projects.p3Title": "AWS IaC Cloud Starter",
    "projects.p3Desc":
      "AWS Terraform starter (VPC, encrypted S3 Data Lake, ECR & least-privilege IAM), containerized service & GitHub Actions CI.",

    "journey.title": "JOURNEY, RESEARCH & EDUCATION",
    "journey.t1Date": "Present · Independent Projects",
    "journey.t1Title": "Independent Cloud, Data, BI & AI Engineering Projects",
    "journey.t1Desc":
      "Designing and deploying end-to-end solutions: ETL pipelines, Power BI executive dashboards (DAX/M), FastAPI REST services, RAG assistants, Terraform IaC & AWS Serverless.",
    "journey.t2Date": "Experience · Applied Research",
    "journey.t2Title": "Research Group (Semillero de Investigación) — Universidad Sergio Arboleda",
    "journey.t2Desc":
      "Active academic research group member developing applied data analysis, technical documentation, prototyping & teamwork skills.",
    "journey.t3Date": "Higher Education · Colombia",
    "journey.t3Title": "Universidad Sergio Arboleda",
    "journey.t3Desc":
      "University education complemented by hands-on specialization in Cloud Engineering (AWS), Data Engineering, Power BI & Applied AI.",

    "contact.title": "LET'S BUILD SOMETHING?",
    "contact.desc":
      "Open to Junior opportunities in Development, Cloud (AWS), Data Engineering, Power BI & AI (Colombia or remote). Let's connect!",
    "contact.copy": "📋 COPY EMAIL",
    "pet.qDemo": "🚀 Best demo",
    "pet.qHire": "💼 Hire me",
    "pet.qPlay": "🎮 Play",
    "pet.qSleep": "💤 Sleep",
    "footer.rights": "TERMINAL 8-BIT EDITION · GITHUB PAGES",
    "footer.top": "[↑ TOP]"
  }
};

// -----------------------------------------------------
// 8-Bit Chiptune Web Audio SFX (opt-in, muted by default)
// -----------------------------------------------------
let sfxEnabled = false;
let audioCtx = null;

function playBeep(freq = 520, dur = 0.055) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

// 8-Bit Pixel Spark Burst on Button Clicks
function spawnPixelBurst(x, y) {
  const colors = ["#00ff9d", "#38bdf8", "#fbbf24", "#c084fc"];
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("span");
    p.className = "px-spark";
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    document.body.appendChild(p);
    const angle = (Math.PI * 2 * i) / 6;
    const dist = 16 + Math.random() * 16;
    requestAnimationFrame(() => {
      p.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
      p.style.opacity = "0";
    });
    setTimeout(() => p.remove(), 380);
  }
}

// -----------------------------------------------------
// Bilingual ES / EN Toggle
// -----------------------------------------------------
let currentLang = localStorage.getItem("fm_lang") || "es";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("fm_lang", lang);
  document.documentElement.lang = lang;
  const dict = translations[lang] || translations.es;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langToggle").textContent = lang === "es" ? "ES ✓ / EN" : "ES / EN ✓";
}

document.getElementById("langToggle").addEventListener("click", (e) => {
  playBeep(660);
  spawnPixelBurst(e.clientX, e.clientY);
  applyLanguage(currentLang === "es" ? "en" : "es");
});

applyLanguage(currentLang);

// CRT & SFX Toggles
const crtBtn = document.getElementById("crtToggle");
crtBtn.addEventListener("click", () => {
  const isOn = document.body.classList.toggle("crt-on");
  crtBtn.classList.toggle("active", isOn);
  crtBtn.textContent = isOn ? "CRT: ON" : "CRT: OFF";
  playBeep(440);
});

const sfxBtn = document.getElementById("sfxToggle");
sfxBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  sfxBtn.classList.toggle("active", sfxEnabled);
  sfxBtn.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
  if (sfxEnabled) playBeep(740, 0.08);
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// -----------------------------------------------------
// Interactive Terminal Shell
// -----------------------------------------------------
const cliOutput = document.getElementById("cliOutput");
const cliForm = document.getElementById("cliForm");
const cliInput = document.getElementById("cliInput");

function appendCli(text, cls = "cli-res") {
  const div = document.createElement("div");
  div.className = `cli-line ${cls}`;
  div.textContent = text;
  cliOutput.appendChild(div);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  playBeep(580);
  appendCli(`guest@fm:~$ ${cmd}`, "cli-cmd");

  if (cmd === "clear") {
    cliOutput.innerHTML = "";
    return;
  }

  const responses = {
    help:
      currentLang === "es"
        ? "Comandos: whoami | projects | skills | education | contact | clear"
        : "Commands: whoami | projects | skills | education | contact | clear",
    whoami:
      currentLang === "es"
        ? "Federico Moza (Federico Molano) — Junior Dev · Cloud (AWS) · AI · Data & Power BI Engineer · Colombia."
        : "Federico Moza (Federico Molano) — Junior Dev · Cloud (AWS) · AI · Data & Power BI Engineer · Colombia.",
    projects:
      "10 repos published (4 live browser demos):\n• Real-Time Cloud & AI Simulator (60fps)\n• Power BI Enterprise Retail Analytics (DAX/M)\n• AWS Cost & FinOps Estimator\n• AI Data Explorer Studio\n• Fintech API · AI RAG · ETL · AWS Serverless · IaC",
    skills:
      "AWS (Lambda, SQS, S3, VPC, Terraform) · Python · SQL · Power BI (DAX/M) · FastAPI · RAG/LLMs · Docker · GitHub Actions",
    education:
      currentLang === "es"
        ? "Universidad Sergio Arboleda (Colombia) · Semillero de Investigación · Proyectos Independientes Cloud/Data/AI."
        : "Universidad Sergio Arboleda (Colombia) · Academic Research Group · Independent Cloud/Data/AI Projects.",
    contact:
      "LinkedIn: linkedin.com/in/federico-molano\nEmail: fedemolano@gmail.com\nGitHub: github.com/federicomoza"
  };

  if (responses[cmd]) {
    appendCli(responses[cmd], "cli-res");
  } else {
    appendCli(`bash: ${cmd}: command not found. Type 'help'.`, "cli-err");
  }
}

cliForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runCommand(cliInput.value);
  cliInput.value = "";
});

document.querySelectorAll(".q-cmd").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    spawnPixelBurst(e.clientX, e.clientY);
    runCommand(btn.dataset.cmd);
  });
});

// Boot banner
appendCli("BOOTING FEDERICO_OS v2.0 [8-BIT TERMINAL]...", "c-cyan");
appendCli("OK — 10 projects loaded · 4 live interactive apps ready.", "c-green");
appendCli("Type 'help' or click any command button below.", "c-muted");

// -----------------------------------------------------
// Expandable Specialty Cards (Accordion)
// -----------------------------------------------------
const specCards = document.querySelectorAll(".spec-card");

function toggleSpecCard(card, evt) {
  const isOpen = card.classList.toggle("open");
  card.setAttribute("aria-expanded", String(isOpen));
  const toggleEl = card.querySelector(".spec-toggle");
  if (toggleEl) toggleEl.textContent = isOpen ? "[-]" : "[+]";
  playBeep(isOpen ? 640 : 420);
  if (evt && evt.clientX) spawnPixelBurst(evt.clientX, evt.clientY);
}

specCards.forEach((card) => {
  card.addEventListener("click", (e) => toggleSpecCard(card, e));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSpecCard(card);
    }
  });
});

// -----------------------------------------------------
// Project Category Filters + 8-Bit Carousel
// -----------------------------------------------------
const filterBtns = document.querySelectorAll(".filter-btn");
const projCards = Array.from(document.querySelectorAll(".proj-card"));
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");
const carouselDots = document.getElementById("carouselDots");
const carouselCounter = document.getElementById("carouselCounter");

let activeFilter = "all";
let currentPage = 0;

function getPerPage() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 980) return 2;
  return 3;
}

function getFilteredCards() {
  return projCards.filter((card) => {
    if (activeFilter === "all") return true;
    const tags = (card.dataset.tags || "").split(" ");
    return tags.includes(activeFilter);
  });
}

function renderCarousel() {
  const filtered = getFilteredCards();
  const perPage = getPerPage();
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (currentPage >= totalPages) currentPage = totalPages - 1;
  if (currentPage < 0) currentPage = 0;

  const start = currentPage * perPage;
  const end = start + perPage;
  const visibleSet = new Set(filtered.slice(start, end));

  projCards.forEach((card) => {
    card.classList.toggle("hidden-card", !visibleSet.has(card));
  });

  const pad = (n) => String(n).padStart(2, "0");
  carouselCounter.textContent = `[ ${pad(currentPage + 1)} / ${pad(totalPages)} ]`;

  carouselDots.innerHTML = "";
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `c-dot${i === currentPage ? " active" : ""}`;
    dot.setAttribute("aria-label", `Page ${i + 1}`);
    dot.addEventListener("click", (e) => {
      playBeep(540);
      spawnPixelBurst(e.clientX, e.clientY);
      currentPage = i;
      renderCarousel();
    });
    carouselDots.appendChild(dot);
  }
}

carouselPrev.addEventListener("click", (e) => {
  const totalPages = Math.max(1, Math.ceil(getFilteredCards().length / getPerPage()));
  currentPage = (currentPage - 1 + totalPages) % totalPages;
  playBeep(480);
  spawnPixelBurst(e.clientX, e.clientY);
  renderCarousel();
});

carouselNext.addEventListener("click", (e) => {
  const totalPages = Math.max(1, Math.ceil(getFilteredCards().length / getPerPage()));
  currentPage = (currentPage + 1) % totalPages;
  playBeep(600);
  spawnPixelBurst(e.clientX, e.clientY);
  renderCarousel();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    playBeep(500);
    spawnPixelBurst(e.clientX, e.clientY);
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    currentPage = 0;
    renderCarousel();
  });
});

window.addEventListener("resize", renderCarousel);
renderCarousel();

// -----------------------------------------------------
// Collapsible Project Details + Lazy Mini Live Preview
// -----------------------------------------------------
document.querySelectorAll(".proj-toggle-head").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = btn.closest(".proj-card");
    const isOpen = card.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    const ind = btn.querySelector(".proj-toggle-ind");
    if (ind) ind.textContent = isOpen ? "[-]" : "[+]";

    // Lazy-load embedded live preview iframe on first expand
    if (isOpen) {
      const iframe = card.querySelector(".mini-iframe");
      if (iframe && !iframe.getAttribute("src") && iframe.dataset.src) {
        iframe.setAttribute("src", iframe.dataset.src);
      }
    }

    playBeep(isOpen ? 640 : 420);
    spawnPixelBurst(e.clientX, e.clientY);
  });
});

// -----------------------------------------------------
// Full Interactive 8-Bit Live Preview Modal
// -----------------------------------------------------
const previewModal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const previewModalTitle = document.getElementById("previewModalTitle");
const previewOpenNew = document.getElementById("previewOpenNew");
const previewCloseBtn = document.getElementById("previewCloseBtn");

function openPreviewModal(url, title) {
  previewModalTitle.textContent = `LIVE_PREVIEW.EXE — ${title}`;
  previewOpenNew.setAttribute("href", url);
  previewFrame.setAttribute("src", url);
  previewModal.classList.remove("hidden-modal");
  document.body.style.overflow = "hidden";
  playBeep(700, 0.07);
}

function closePreviewModal() {
  previewModal.classList.add("hidden-modal");
  previewFrame.setAttribute("src", "about:blank");
  document.body.style.overflow = "";
  playBeep(380, 0.05);
}

document.querySelectorAll("[data-open-preview]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    spawnPixelBurst(e.clientX, e.clientY);
    openPreviewModal(btn.dataset.openPreview, btn.dataset.previewTitle || "Live Demo");
  });
});

previewCloseBtn.addEventListener("click", closePreviewModal);
previewModal.addEventListener("click", (e) => {
  if (e.target === previewModal) closePreviewModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !previewModal.classList.contains("hidden-modal")) {
    closePreviewModal();
  }
});

// Copy Email Button
document.getElementById("copyEmailBtn").addEventListener("click", (e) => {
  playBeep(720);
  spawnPixelBurst(e.clientX, e.clientY);
  navigator.clipboard?.writeText("fedemolano@gmail.com");
  const btn = e.currentTarget;
  btn.textContent = currentLang === "es" ? "✓ EMAIL COPIADO!" : "✓ EMAIL COPIED!";
  setTimeout(() => {
    btn.textContent = translations[currentLang]["contact.copy"];
  }, 1800);
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// -----------------------------------------------------
// Subtle 8-Bit Pixel Starfield Background
// -----------------------------------------------------
const bgCanvas = document.getElementById("pixelBg");
const bgCtx = bgCanvas.getContext("2d");
let stars = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  stars = Array.from({ length: 48 }, () => ({
    x: Math.floor(Math.random() * bgCanvas.width),
    y: Math.floor(Math.random() * bgCanvas.height),
    size: Math.random() < 0.7 ? 2 : 4,
    speed: 0.25 + Math.random() * 0.45,
    color: Math.random() < 0.65 ? "#00ff9d" : "#38bdf8"
  }));
}

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  stars.forEach((s) => {
    s.y += s.speed;
    if (s.y > bgCanvas.height) {
      s.y = -4;
      s.x = Math.floor(Math.random() * bgCanvas.width);
    }
    bgCtx.fillStyle = s.color;
    bgCtx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
  });
  requestAnimationFrame(animateBg);
}

window.addEventListener("resize", resizeBg);
resizeBg();
animateBg();

// -----------------------------------------------------
// 8-Bit Roaming & Responding Virtual Pet (BYTE)
// -----------------------------------------------------
const petStage = document.getElementById("petStage");
const petActor = document.getElementById("petActor");
const petBubble = document.getElementById("petBubble");
const petMenu = document.getElementById("petMenu");
const petSpriteBtn = document.getElementById("petSpriteBtn");
const petCloseMenu = document.getElementById("petCloseMenu");
const petChatForm = document.getElementById("petChatForm");
const petChatInput = document.getElementById("petChatInput");
const petWakeBtn = document.getElementById("petWakeBtn");

let petX = 40;
let petTargetX = 240;
let petPausedUntil = 0;
let petMenuOpen = false;
let petSleeping = false;
let bubbleTimer = null;

function petSay(msg, duration = 4500) {
  if (petSleeping) return;
  petBubble.textContent = msg;
  petBubble.classList.add("visible");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    if (!petMenuOpen) petBubble.classList.remove("visible");
  }, duration);
}

function petJump() {
  petActor.classList.remove("jumping");
  void petActor.offsetWidth;
  petActor.classList.add("jumping");
  playBeep(660, 0.05);
  setTimeout(() => playBeep(880, 0.06), 70);
  const rect = petSpriteBtn.getBoundingClientRect();
  spawnPixelBurst(rect.left + rect.width / 2, rect.top + 10);
}

function pickNewPetTarget() {
  const margin = 90;
  const maxX = Math.max(margin + 20, window.innerWidth - margin - 60);
  petTargetX = margin + Math.random() * (maxX - margin);
}

function updatePetMovement() {
  if (!petSleeping && !petMenuOpen && Date.now() > petPausedUntil) {
    const dx = petTargetX - petX;
    if (Math.abs(dx) < 6) {
      petActor.classList.remove("walking");
      petPausedUntil = Date.now() + 1800 + Math.random() * 2400;
      pickNewPetTarget();
    } else {
      const speed = 1.15;
      petX += Math.sign(dx) * speed;
      petActor.classList.add("walking");
      petActor.classList.toggle("facing-left", dx < 0);
    }
  } else {
    petActor.classList.remove("walking");
  }

  const maxClamp = Math.max(20, window.innerWidth - 90);
  petX = Math.min(maxClamp, Math.max(20, petX));
  petActor.style.left = `${Math.round(petX)}px`;
  requestAnimationFrame(updatePetMovement);
}

function petReply(rawText) {
  const q = rawText.trim().toLowerCase();
  const isEs = currentLang === "es";
  petJump();

  if (q.includes("hola") || q.includes("hi") || q.includes("hello")) {
    return isEs
      ? "¡Bip bup! Hola 👋 Soy BYTE. Pregúntame por proyectos, AWS, Power BI o contacto."
      : "Beep boop! Hi 👋 I'm BYTE. Ask me about projects, AWS, Power BI, or contact!";
  }
  if (q.includes("power") || q.includes("bi") || q.includes("dax")) {
    return isEs
      ? "📊 El proyecto de Power BI trae Modelo Estrella Kimball, DAX (YoY %, ABC Pareto) y demo en vivo."
      : "📊 The Power BI project includes a Kimball Star Schema, DAX (YoY %, ABC Pareto) & live demo!";
  }
  if (q.includes("aws") || q.includes("cloud") || q.includes("nube")) {
    return isEs
      ? "☁️ Prueba el Simulador 60fps de AWS + AI o la calculadora FinOps en la sección de proyectos."
      : "☁️ Try the 60fps AWS + AI Simulator or FinOps Cost Estimator in the Projects carousel!";
  }
  if (q.includes("proyect") || q.includes("demo")) {
    return isEs
      ? "🚀 Hay 10 repos y 4 apps ejecutables en vivo. ¡Usa 👁 PREVIEW para probarlas aquí mismo!"
      : "🚀 10 repos & 4 live browser apps! Click 👁 PREVIEW to test them right here.";
  }
  if (q.includes("uni") || q.includes("educa") || q.includes("sergio")) {
    return isEs
      ? "🎓 Federico estudia en la Universidad Sergio Arboleda y participa en Semillero de Investigación."
      : "🎓 Federico studies at Universidad Sergio Arboleda and joins an Academic Research Group.";
  }
  if (q.includes("contact") || q.includes("mail") || q.includes("linkedin") || q.includes("contrat")) {
    return isEs
      ? "💼 Escríbele a fedemolano@gmail.com o conecta en linkedin.com/in/federico-molano"
      : "💼 Reach out at fedemolano@gmail.com or linkedin.com/in/federico-molano";
  }
  return isEs
    ? "🤖 ¡Interesante! Prueba escribir 'proyectos', 'aws', 'power bi' o 'contacto'."
    : "🤖 Cool! Try asking about 'projects', 'aws', 'power bi', or 'contact'.";
}

petSpriteBtn.addEventListener("click", () => {
  petMenuOpen = !petMenuOpen;
  petMenu.classList.toggle("hidden-pet-menu", !petMenuOpen);
  petJump();
  if (petMenuOpen) {
    petSay(
      currentLang === "es"
        ? "¡Hola! ¿Qué quieres explorar del portafolio?"
        : "Hi! What would you like to explore?",
      6000
    );
    petChatInput.focus();
  }
});

petCloseMenu.addEventListener("click", () => {
  petMenuOpen = false;
  petMenu.classList.add("hidden-pet-menu");
  petBubble.classList.remove("visible");
});

document.querySelectorAll("[data-pet-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const act = btn.dataset.petAction;
    if (act === "demo") {
      petSay(petReply("demo"), 5500);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (act === "hire") {
      petSay(petReply("contacto"), 5500);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else if (act === "jump") {
      petJump();
      petSay(currentLang === "es" ? "✨ ¡+100 XP! ¡Gracias por jugar!" : "✨ +100 XP! Thanks for playing!", 3500);
    } else if (act === "sleep") {
      petSleeping = true;
      petMenuOpen = false;
      petMenu.classList.add("hidden-pet-menu");
      petStage.classList.add("hidden-pet-menu");
      petWakeBtn.classList.remove("hidden-pet-menu");
    }
  });
});

petWakeBtn.addEventListener("click", () => {
  petSleeping = false;
  petStage.classList.remove("hidden-pet-menu");
  petWakeBtn.classList.add("hidden-pet-menu");
  petJump();
  petSay(currentLang === "es" ? "⚡ ¡BYTE ha despertado!" : "⚡ BYTE is back online!", 3500);
});

petChatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const txt = petChatInput.value.trim();
  if (!txt) return;
  petSay(petReply(txt), 6000);
  petChatInput.value = "";
});

// Contextual pet reactions to user interactions on the page
document.querySelectorAll("[data-open-preview]").forEach((btn) => {
  btn.addEventListener("click", () => {
    petSay(
      currentLang === "es"
        ? "⚡ ¡Abriendo demo interactiva en vivo!"
        : "⚡ Launching live interactive preview!",
      3500
    );
  });
});

// Initial welcome greeting
setTimeout(() => {
  petSay(
    currentLang === "es"
      ? "¡Hola! Soy BYTE 🤖 Haz clic en mí para chatear"
      : "Hi! I'm BYTE 🤖 Click me to chat!",
    5000
  );
}, 900);

pickNewPetTarget();
updatePetMovement();
