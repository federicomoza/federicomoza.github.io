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
    "stack.hint": "> Despliega cada categoría y haz clic en cualquier icono para ver qué es",
    "projects.title": "PROYECTOS & DEMOS EN VIVO",
    "projects.previewBtn": "👁 PREVIEW",
    "projects.tryLive": "▶ RUN DEMO",
    "projects.viewRepo": "VIEW REPO →",

    "projects.p11Title": "RetailGuard AI — Enterprise Platform",
    "projects.p11Desc":
      "Plataforma Enterprise End-to-End: ETL Medallion (Bronze→Silver→Gold), Fraud AI explicable, Churn RFM, AI Copilot, FastAPI, AWS Terraform+Lambda, Power BI DAX y Control Tower de 5 pestañas.",
    "projects.p12Title": "n8n AI & Data Automation Suite",
    "projects.p12Desc":
      "3 flujos n8n JSON importables (AI Lead Qualifier, Monitor DQ/Fraude e Ingesta RAG) + Docker Compose PostgreSQL, validador CI y Simulador interactivo de nodos.",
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
    "journey.t3Date": "Egresado · Colombia",
    "journey.t3Title": "Egresado — Universidad Sergio Arboleda",
    "journey.t3Desc":
      "Egresado de la Universidad Sergio Arboleda, complementando mi formación profesional con especialización práctica en Cloud Engineering (AWS), Data Engineering, Business Intelligence (Power BI) e Inteligencia Artificial Aplicada.",

    "contact.title": "¿CONSTRUIMOS ALGO JUNTOS?",
    "contact.desc":
      "Disponible para oportunidades Junior en Desarrollo, Cloud (AWS), Data Engineering, Power BI e IA (Colombia o remoto). ¡Conectemos!",
    "contact.copy": "📋 COPIAR EMAIL",
    "pet.aWave": "👋 Saludar",
    "pet.aCoffee": "☕ Café",
    "pet.aWork": "💻 Code",
    "pet.aJump": "🎮 Saltar",
    "pet.aSleep": "💤 Dormir",
    "pet.qProjects": "Proyectos",
    "pet.qStudy": "Estudios",
    "pet.qContact": "Contacto",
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
    "stack.hint": "> Expand each category and click any icon to see what it is",
    "projects.title": "PROJECTS & LIVE DEMOS",
    "projects.previewBtn": "👁 PREVIEW",
    "projects.tryLive": "▶ RUN DEMO",
    "projects.viewRepo": "VIEW REPO →",

    "projects.p11Title": "RetailGuard AI — Enterprise Platform",
    "projects.p11Desc":
      "End-to-End Enterprise Platform: Medallion ETL (Bronze→Silver→Gold), Explainable Fraud AI, RFM Churn, AI Copilot, FastAPI, AWS Terraform+Lambda, Power BI DAX & 5-tab Control Tower.",
    "projects.p12Title": "n8n AI & Data Automation Suite",
    "projects.p12Desc":
      "3 importable n8n workflow JSONs (AI Lead Qualifier, Cloud DQ Monitor & RAG Ingestion) + Docker Compose PostgreSQL, CI validator & interactive node simulator.",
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
    "journey.t3Date": "Graduate · Colombia",
    "journey.t3Title": "Graduate — Universidad Sergio Arboleda",
    "journey.t3Desc":
      "Universidad Sergio Arboleda graduate, complementing my university degree with hands-on specialization in Cloud Engineering (AWS), Data Engineering, Business Intelligence (Power BI), and Applied AI.",

    "contact.title": "LET'S BUILD SOMETHING?",
    "contact.desc":
      "Open to Junior opportunities in Development, Cloud (AWS), Data Engineering, Power BI & AI (Colombia or remote). Let's connect!",
    "contact.copy": "📋 COPY EMAIL",
    "pet.aWave": "👋 Wave",
    "pet.aCoffee": "☕ Coffee",
    "pet.aWork": "💻 Code",
    "pet.aJump": "🎮 Jump",
    "pet.aSleep": "💤 Sleep",
    "pet.qProjects": "Projects",
    "pet.qStudy": "Education",
    "pet.qContact": "Contact",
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
  document.querySelectorAll(".tech-tile.active").forEach((tile) => {
    const cat = tile.closest(".skill-cat");
    if (cat && typeof renderTechBubble === "function") {
      renderTechBubble(cat, tile.dataset.tech);
    }
  });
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
      "12 repos published (6 live browser demos):\n• ★ RetailGuard AI — Enterprise Platform (Medallion + Fraud AI + AWS + PBI)\n• n8n AI & Data Automation Suite (Live Workflow Simulator)\n• Real-Time Cloud & AI Simulator (60fps)\n• Power BI Enterprise Retail Analytics (DAX/M)\n• AWS FinOps · AI Data Studio · Fintech API · AI RAG · ETL · Serverless",
    skills:
      "AWS (Lambda, SQS, S3, VPC, Terraform) · n8n · Python · SQL · Power BI (DAX/M) · FastAPI · RAG/LLMs · Docker · CI/CD",
    education:
      currentLang === "es"
        ? "Egresado de la Universidad Sergio Arboleda (Colombia) · Semillero de Investigación · Proyectos Independientes Cloud/Data/AI."
        : "Graduate of Universidad Sergio Arboleda (Colombia) · Academic Research Group · Independent Cloud/Data/AI Projects.",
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
// Expandable Skill Categories + Tech Icon Info Bubbles
// -----------------------------------------------------
const TECH_INFO = {
  aws: {
    name: "Amazon Web Services (AWS)",
    es: "Nube líder mundial. La uso para cómputo serverless (Lambda), colas (SQS), almacenamiento Data Lake (S3), redes (VPC) e IAM de mínimo privilegio.",
    en: "Leading cloud platform. I use it for serverless compute (Lambda), queues (SQS), Data Lake storage (S3), networking (VPC), and least-privilege IAM."
  },
  docker: {
    name: "Docker",
    es: "Plataforma de contenedores que empaqueta aplicaciones y dependencias para que corran igual en desarrollo y en la nube.",
    en: "Containerization platform that packages apps and dependencies so they run identically in development and production."
  },
  terraform: {
    name: "Terraform (IaC)",
    es: "Herramienta de Infraestructura como Código para crear, versionar y replicar recursos cloud en AWS de forma automatizada.",
    en: "Infrastructure as Code tool to provision, version, and reproduce AWS cloud architectures reliably."
  },
  ghactions: {
    name: "GitHub Actions",
    es: "Motor de CI/CD integrado en GitHub para ejecutar pruebas unitarias, validaciones Terraform y despliegues automáticos en cada push.",
    en: "CI/CD automation inside GitHub to run unit tests, Terraform checks, and deployments on every push."
  },
  linux: {
    name: "Linux",
    es: "Sistema operativo base de servidores, contenedores y entornos cloud; lo uso para scripting, automatización y despliegue.",
    en: "Core OS powering cloud servers and containers; used for shell scripting, automation, and deployments."
  },
  gcp: {
    name: "Google Cloud (GCP)",
    es: "Plataforma cloud de Google con servicios orientados a analítica de datos (BigQuery), contenedores e inteligencia artificial.",
    en: "Google's cloud platform featuring managed analytics (BigQuery), containers, and AI tooling."
  },
  python: {
    name: "Python",
    es: "Mi lenguaje principal para ingeniería de datos (ETL), APIs REST con FastAPI, automatización, pruebas unitarias e IA aplicada.",
    en: "My primary language for Data Engineering (ETL), FastAPI REST services, automation, unit tests, and applied AI."
  },
  sql: {
    name: "SQL & PostgreSQL",
    es: "Lenguaje estándar para consultar, modelar (Star Schema Kimball) y transformar datos confiables en bases relacionales y warehouses.",
    en: "Standard query language for modeling (Kimball Star Schema), querying, and transforming relational & warehouse data."
  },
  powerbi: {
    name: "Power BI (DAX & M)",
    es: "Plataforma de Business Intelligence. Creo modelos estrella, medidas DAX avanzadas (YoY, YTD, ABC Pareto) y ETL con Power Query M.",
    en: "Business Intelligence suite where I build Star Schemas, advanced DAX (YoY, YTD, ABC Pareto), and Power Query M pipelines."
  },
  pandas: {
    name: "Pandas",
    es: "Librería de Python para limpieza, validación, agregación y análisis tabular rápido de datasets.",
    en: "Python library for fast tabular data cleaning, validation, aggregation, and exploratory analysis."
  },
  spark: {
    name: "Apache Spark",
    es: "Motor de procesamiento distribuido para transformar grandes volúmenes de datos en batch o streaming.",
    en: "Distributed processing engine built for large-scale batch and streaming data transformations."
  },
  bigquery: {
    name: "BigQuery",
    es: "Data warehouse serverless en la nube capaz de ejecutar analítica SQL sobre terabytes de datos en segundos.",
    en: "Serverless cloud data warehouse designed to run analytical SQL queries across massive datasets in seconds."
  },
  n8n: {
    name: "n8n Workflow Automation",
    es: "Plataforma de automatización visual y nodos AI. Orquesta Webhooks, APIs REST, LLMs, PostgreSQL, Slack y AWS con flujos JSON reproducibles.",
    en: "Visual & AI workflow automation platform orchestrating Webhooks, REST APIs, LLMs, PostgreSQL, Slack, and AWS via reproducible JSON workflows."
  },
  pytorch: {
    name: "PyTorch",
    es: "Framework de Deep Learning para entrenar, ajustar y evaluar redes neuronales y modelos de IA.",
    en: "Deep Learning framework used to build, train, and evaluate neural networks and AI models."
  },
  sklearn: {
    name: "Scikit-learn",
    es: "Librería clásica de Machine Learning en Python para clasificación, regresión, clustering y métricas de evaluación.",
    en: "Classic Python Machine Learning library for classification, regression, clustering, and model evaluation."
  },
  langchain: {
    name: "LangChain",
    es: "Framework para orquestar LLMs, pipelines RAG, memoria conversacional y herramientas para agentes de IA.",
    en: "Framework for orchestrating LLMs, RAG pipelines, conversational memory, and AI agent tools."
  },
  huggingface: {
    name: "Hugging Face",
    es: "Ecosistema abierto de modelos, embeddings y datasets preentrenados para NLP e IA generativa.",
    en: "Open ecosystem of pretrained models, embeddings, and datasets for NLP and generative AI."
  },
  fastapi: {
    name: "FastAPI",
    es: "Framework moderno de Python de alto rendimiento para construir APIs REST tipadas con validación Pydantic y Swagger automático.",
    en: "High-performance modern Python framework for typed REST APIs with Pydantic validation and automatic Swagger docs."
  },
  javascript: {
    name: "JavaScript",
    es: "Lenguaje de la web con el que construyo interfaces dinámicas, simuladores en Canvas, dashboards y a Mini-Federico.",
    en: "Web programming language I use to build interactive UIs, Canvas simulators, live dashboards, and Mini-Federico."
  },
  html5: {
    name: "HTML5 & CSS3",
    es: "Estructura semántica y estilos responsivos (incluyendo animaciones retro 8-bit y diseño móvil sin frameworks pesados).",
    en: "Semantic web structure and responsive styling (including 8-bit retro animations and mobile-first layouts)."
  },
  git: {
    name: "Git & GitHub",
    es: "Control de versiones distribuido para gestionar ramas, historial limpio, colaboración y despliegues en GitHub Pages.",
    en: "Distributed version control for branching, clean commit history, collaboration, and GitHub Pages deployments."
  }
};

let activeTechKey = null;

function renderTechBubble(catEl, techKey) {
  const info = TECH_INFO[techKey];
  if (!info) return;
  const bubble = catEl.querySelector(".tech-bubble");
  if (!bubble) return;
  bubble.querySelector(".tech-bubble-name").textContent = info.name;
  bubble.querySelector(".tech-bubble-desc").textContent = currentLang === "es" ? info.es : info.en;
  bubble.classList.remove("hidden-bubble");
}

document.querySelectorAll(".skill-cat-head").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const cat = btn.closest(".skill-cat");
    const isOpen = cat.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    const ind = btn.querySelector(".skill-cat-ind");
    if (ind) ind.textContent = isOpen ? "[-]" : "[+]";
    playBeep(isOpen ? 640 : 420);
    spawnPixelBurst(e.clientX, e.clientY);
  });
});

document.querySelectorAll(".tech-tile[data-tech]").forEach((tile) => {
  tile.addEventListener("click", (e) => {
    e.stopPropagation();
    const key = tile.dataset.tech;
    const cat = tile.closest(".skill-cat");
    const bubble = cat.querySelector(".tech-bubble");
    const alreadyActive = tile.classList.contains("active") && !bubble.classList.contains("hidden-bubble");

    cat.querySelectorAll(".tech-tile").forEach((t) => t.classList.remove("active"));

    if (alreadyActive) {
      bubble.classList.add("hidden-bubble");
      activeTechKey = null;
      playBeep(420);
      return;
    }

    tile.classList.add("active");
    activeTechKey = key;
    renderTechBubble(cat, key);
    playBeep(680);
    spawnPixelBurst(e.clientX, e.clientY);

    // Mini-Federico also reacts when you inspect a tech icon!
    if (typeof petState !== "undefined" && petState !== "sleep") {
      const info = TECH_INFO[key];
      if (info && typeof petSay === "function") {
        petSay(
          currentLang === "es" ? `💡 ${info.name}: ${info.es}` : `💡 ${info.name}: ${info.en}`,
          5200
        );
      }
    }
  });
});

document.querySelectorAll(".tech-bubble-close").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const cat = btn.closest(".skill-cat");
    cat.querySelectorAll(".tech-tile").forEach((t) => t.classList.remove("active"));
    cat.querySelector(".tech-bubble").classList.add("hidden-bubble");
    activeTechKey = null;
    playBeep(390);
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
// 8-Bit Roaming & Responding Mini-Federico (Sprite Sheet + Chatbot)
// -----------------------------------------------------
const petActor = document.getElementById("petActor");
const petBubble = document.getElementById("petBubble");
const petMenu = document.getElementById("petMenu");
const petSpriteBtn = document.getElementById("petSpriteBtn");
const petSprite = document.getElementById("petSprite");
const petCloseMenu = document.getElementById("petCloseMenu");
const petChatLog = document.getElementById("petChatLog");
const petChatForm = document.getElementById("petChatForm");
const petChatInput = document.getElementById("petChatInput");

const PET_ANIMS = {
  idle: { row: 0, frames: [0, 0, 0, 0, 0, 1, 2, 3], fps: 5, loop: true },
  walk: { row: 1, frames: [0, 1, 2, 3, 4], fps: 9, loop: true },
  wave: { row: 2, frames: [0, 1, 2, 1, 2, 3], fps: 7, loop: false },
  jump: { row: 3, frames: [0, 1, 2, 1, 3], fps: 8, loop: false },
  sleep: { row: 4, frames: [0, 1, 2, 1, 2], fps: 2.5, loop: true },
  wake: { row: 4, frames: [3, 4, 0], fps: 5, loop: false },
  coffee: { row: 5, frames: [0, 1, 2, 2, 3, 4, 0], fps: 4.5, loop: false },
  work: { row: 6, frames: [0, 1, 2, 3, 1, 2, 3], fps: 4.5, loop: true },
};

let currentAnim = "idle";
let animFrameIdx = 0;
let lastFrameTs = 0;
let animOnDone = null;
let petX = 48;
let petTargetX = 260;
let petState = "wave"; // idle | walk | action | sleep
let stateUntil = Date.now() + 2600;
let petMenuOpen = false;
let bubbleTimer = null;

function setSpriteCell(row, col) {
  const xPct = (col / 4) * 100;
  const yPct = (row / 6) * 100;
  petSprite.style.backgroundPosition = `${xPct}% ${yPct}%`;
}

function playPetAnim(name, onDone = null) {
  if (!PET_ANIMS[name]) return;
  if (currentAnim === name && PET_ANIMS[name].loop && !onDone) return;
  currentAnim = name;
  animFrameIdx = 0;
  lastFrameTs = 0;
  animOnDone = onDone;
  const spec = PET_ANIMS[name];
  setSpriteCell(spec.row, spec.frames[0]);
}

function petSay(msg, duration = 4500) {
  petBubble.textContent = msg;
  petBubble.classList.add("visible");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    if (!petMenuOpen) petBubble.classList.remove("visible");
  }, duration);
}

function addChatMessage(sender, text) {
  const div = document.createElement("div");
  div.className = `pet-msg ${sender === "user" ? "pet-msg-user" : "pet-msg-bot"}`;
  div.textContent = text;
  petChatLog.appendChild(div);
  petChatLog.scrollTop = petChatLog.scrollHeight;
}

function pickNewPetTarget() {
  const margin = 80;
  const maxX = Math.max(margin + 40, window.innerWidth - margin - 100);
  petTargetX = margin + Math.random() * (maxX - margin);
}

function triggerManualAnim(name) {
  petState = name === "sleep" ? "sleep" : "action";
  if (name === "sleep") {
    playPetAnim("sleep");
    petSay(currentLang === "es" ? "💤 zZz... Haz clic en mí para despertarme" : "💤 zZz... Click me to wake up", 4500);
    return;
  }

  if (name === "jump") {
    playBeep(660, 0.05);
    setTimeout(() => playBeep(880, 0.06), 70);
    const rect = petSpriteBtn.getBoundingClientRect();
    spawnPixelBurst(rect.left + rect.width / 2, rect.top + 16);
  } else {
    playBeep(560, 0.05);
  }

  const duration = name === "work" ? 4200 : 1800;
  stateUntil = Date.now() + duration;
  playPetAnim(name, () => {
    if (petState !== "sleep") {
      petState = "idle";
      playPetAnim("idle");
    }
  });
}

function getPetResponse(rawText) {
  const q = rawText.trim().toLowerCase();
  const isEs = currentLang === "es";

  if (q.includes("hola") || q.includes("hi") || q.includes("hello") || q.includes("buenas")) {
    return {
      anim: "wave",
      text: isEs
        ? "¡Hola! Soy Mini-Federico 👋 Bienvenido a mi portafolio. Pregúntame por mis proyectos, AWS, Power BI o estudios."
        : "Hi! I'm Mini-Federico 👋 Welcome to my portfolio! Ask me about my projects, AWS, Power BI, or education.",
    };
  }
  if (q.includes("cafe") || q.includes("café") || q.includes("coffee")) {
    return {
      anim: "coffee",
      text: isEs
        ? "☕ Un buen café colombiano antes de desplegar en AWS y revisar DAX."
        : "☕ Fueling up with Colombian coffee before deploying to AWS!",
    };
  }
  if (q.includes("power") || q.includes("bi") || q.includes("dax") || q.includes("data") || q.includes("etl")) {
    return {
      anim: "work",
      text: isEs
        ? "📊 Tengo un proyecto experto de Power BI (Kimball Star Schema, YoY %, ABC Pareto con RANKX, Power Query M) y pipelines ETL en Python/SQL. ¡Pruébalo con 👁 PREVIEW!"
        : "📊 Check out my expert Power BI project (Kimball Star Schema, YoY %, ABC Pareto via RANKX, Power Query M) & Python/SQL ETL pipelines!",
    };
  }
  if (q.includes("aws") || q.includes("cloud") || q.includes("nube") || q.includes("terraform") || q.includes("docker")) {
    return {
      anim: "work",
      text: isEs
        ? "☁️ Trabajo con AWS (Lambda, SQS, S3, VPC, ECR), Terraform y Docker. Prueba el Simulador 60fps o la Calculadora FinOps arriba."
        : "☁️ I build with AWS (Lambda, SQS, S3, VPC, ECR), Terraform & Docker. Try the 60fps Simulator or FinOps Estimator above!",
    };
  }
  if (q.includes("ai") || q.includes("ia") || q.includes("rag") || q.includes("llm")) {
    return {
      anim: "work",
      text: isEs
        ? "🤖 Construí un asistente RAG con FastAPI + TF-IDF y citas verificables, además del estudio interactivo AI Data Explorer."
        : "🤖 I built a FastAPI RAG Knowledge Assistant with verifiable citations plus the interactive AI Data Explorer Studio!",
    };
  }
  if (q.includes("n8n") || q.includes("automat") || q.includes("workflow")) {
    return {
      anim: "work",
      text: isEs
        ? "⚡ ¡Mira mi suite de n8n! Incluye 3 flujos JSON importables (Lead AI, DQ Monitor y RAG Ingestion) + simulador interactivo de nodos en vivo."
        : "⚡ Check out my n8n Automation Suite! 3 importable workflow JSONs (AI Leads, DQ Monitor, RAG Ingestion) + live interactive node simulator.",
    };
  }
  if (q.includes("proyect") || q.includes("demo") || q.includes("portafolio") || q.includes("retailguard")) {
    return {
      anim: "jump",
      text: isEs
        ? "🚀 ¡Mira RetailGuard AI (#1), n8n Automation Suite (#2) y otros 10 repos con 6 apps en vivo via 👁 PREVIEW!"
        : "🚀 Check out RetailGuard AI (#1), n8n Automation Suite (#2), and 10 more repos with 6 live apps via 👁 PREVIEW!",
    };
  }
  if (q.includes("uni") || q.includes("educa") || q.includes("estudio") || q.includes("sergio") || q.includes("semillero") || q.includes("egresado")) {
    return {
      anim: "wave",
      text: isEs
        ? "🎓 Soy egresado de la Universidad Sergio Arboleda, participé en Semillero de Investigación y desarrollo proyectos independientes."
        : "🎓 I'm a graduate of Universidad Sergio Arboleda, participated in an Academic Research Group, and build independent Cloud/Data/AI projects.",
    };
  }
  if (q.includes("contact") || q.includes("mail") || q.includes("correo") || q.includes("linkedin") || q.includes("contrat") || q.includes("hire")) {
    return {
      anim: "jump",
      text: isEs
        ? "💼 ¡Hablemos! Escríbeme a fedemolano@gmail.com o conecta en linkedin.com/in/federico-molano"
        : "💼 Let's connect! Email fedemolano@gmail.com or reach out at linkedin.com/in/federico-molano",
    };
  }
  if (q.includes("dormir") || q.includes("sleep")) {
    return {
      anim: "sleep",
      text: isEs ? "💤 Hora de una siesta rápida... Haz clic en mí para despertar." : "💤 Power nap time... Click me whenever you want to wake me up!",
    };
  }
  if (q.includes("chiste") || q.includes("joke")) {
    return {
      anim: "jump",
      text: isEs
        ? "😄 ¿Por qué el Data Engineer cruzó la calle? ¡Para hacer JOIN con el otro lado!"
        : "😄 Why did the Data Engineer cross the road? To JOIN the other table!",
    };
  }
  return {
    anim: "idle",
    text: isEs
      ? "🤖 Pregúntame por: proyectos, AWS, Power BI, IA, estudios, café o contacto."
      : "🤖 Ask me about: projects, AWS, Power BI, AI, education, coffee, or contact!",
  };
}

function handleUserChat(txt) {
  const clean = txt.trim();
  if (!clean) return;
  addChatMessage("user", clean);
  const res = getPetResponse(clean);
  addChatMessage("bot", res.text);
  petSay(res.text, 5200);
  triggerManualAnim(res.anim);
}

petSpriteBtn.addEventListener("click", (e) => {
  if (petState === "sleep") {
    petState = "action";
    stateUntil = Date.now() + 1600;
    playBeep(700, 0.06);
    spawnPixelBurst(e.clientX, e.clientY);
    playPetAnim("wake", () => {
      petState = "idle";
      playPetAnim("idle");
    });
    const wakeMsg = currentLang === "es" ? "⚡ ¡Despierto y listo para programar!" : "⚡ Awake and ready to build!";
    petSay(wakeMsg, 4000);
    addChatMessage("bot", wakeMsg);
    return;
  }

  petMenuOpen = !petMenuOpen;
  petMenu.classList.toggle("hidden-pet-menu", !petMenuOpen);
  if (petMenuOpen) {
    petState = "idle";
    playPetAnim("wave", () => playPetAnim("idle"));
    petSay(currentLang === "es" ? "¿En qué te ayudo hoy?" : "How can I help you?", 4500);
    petChatInput.focus();
  }
});

petCloseMenu.addEventListener("click", () => {
  petMenuOpen = false;
  petMenu.classList.add("hidden-pet-menu");
  petBubble.classList.remove("visible");
  if (petState !== "sleep") {
    stateUntil = Date.now() + 1200;
  }
});

document.querySelectorAll("[data-pet-anim]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const anim = btn.dataset.petAnim;
    triggerManualAnim(anim);
    if (anim === "coffee") petSay(getPetResponse("coffee").text, 4000);
    if (anim === "work") petSay(currentLang === "es" ? "💻 Programando pipelines y DAX..." : "💻 Coding pipelines & DAX...", 4000);
    if (anim === "wave") petSay(currentLang === "es" ? "👋 ¡Hola! Qué bueno verte por aquí." : "👋 Hi there! Great to see you.", 3500);
    if (anim === "jump") petSay("✨ +100 XP!", 3000);
  });
});

document.querySelectorAll("[data-pet-topic]").forEach((btn) => {
  btn.addEventListener("click", () => {
    handleUserChat(btn.dataset.petTopic);
  });
});

petChatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserChat(petChatInput.value);
  petChatInput.value = "";
});

// Contextual reactions to page buttons
document.querySelectorAll("[data-open-preview]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (petState === "sleep") return;
    triggerManualAnim("jump");
    petSay(currentLang === "es" ? "⚡ ¡Abriendo demo en vivo!" : "⚡ Launching live demo!", 3500);
  });
});

document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
  if (petState === "sleep") return;
  triggerManualAnim("wave");
  petSay(currentLang === "es" ? "✉ ¡Email copiado! Escríbeme cuando quieras." : "✉ Email copied! Feel free to reach out.", 3500);
});

function petLoop(ts) {
  // 1. Sprite frame advance
  const spec = PET_ANIMS[currentAnim];
  const interval = 1000 / spec.fps;
  if (!lastFrameTs || ts - lastFrameTs >= interval) {
    lastFrameTs = ts;
    setSpriteCell(spec.row, spec.frames[animFrameIdx]);
    animFrameIdx += 1;
    if (animFrameIdx >= spec.frames.length) {
      if (spec.loop) {
        animFrameIdx = 0;
      } else {
        animFrameIdx = spec.frames.length - 1;
        const cb = animOnDone;
        animOnDone = null;
        if (cb) cb();
      }
    }
  }

  // 2. Autonomous virtual pet roaming & mood switching
  const now = Date.now();
  if (petState !== "sleep" && !petMenuOpen) {
    if (petState === "walk") {
      const dx = petTargetX - petX;
      if (Math.abs(dx) < 6) {
        // Arrived: pause and pick a lively idle/coffee/work/wave behavior
        const roll = Math.random();
        if (roll < 0.28) {
          petState = "action";
          stateUntil = now + 2600;
          playPetAnim("coffee", () => {
            petState = "idle";
            playPetAnim("idle");
          });
          petSay(currentLang === "es" ? "☕ Pausa de café..." : "☕ Coffee break...", 2800);
        } else if (roll < 0.52) {
          petState = "action";
          stateUntil = now + 3800;
          playPetAnim("work");
          petSay(currentLang === "es" ? "💻 Revisando código y DAX..." : "💻 Reviewing code & DAX...", 3200);
        } else {
          petState = "idle";
          stateUntil = now + 2200 + Math.random() * 1800;
          playPetAnim("idle");
        }
      } else {
        petX += Math.sign(dx) * 1.25;
        petActor.classList.toggle("facing-left", dx < 0);
        playPetAnim("walk");
      }
    } else if (now > stateUntil) {
      pickNewPetTarget();
      petState = "walk";
      playPetAnim("walk");
    }
  }

  const maxClamp = Math.max(20, window.innerWidth - 110);
  petX = Math.min(maxClamp, Math.max(20, petX));
  petActor.style.left = `${Math.round(petX)}px`;

  requestAnimationFrame(petLoop);
}

// Initial chat seed & welcome wave
addChatMessage(
  "bot",
  currentLang === "es"
    ? "¡Hola! Soy Mini-Federico 🤖 Pregúntame sobre mis proyectos, AWS, Power BI o contacto."
    : "Hi! I'm Mini-Federico 🤖 Ask me about my projects, AWS, Power BI, or contact info."
);
playPetAnim("wave", () => {
  if (petState !== "sleep") {
    petState = "idle";
    playPetAnim("idle");
  }
});
setTimeout(() => {
  petSay(
    currentLang === "es"
      ? "¡Hola! Soy Mini-Federico 👋 Haz clic en mí"
      : "Hi! I'm Mini-Federico 👋 Click me!",
    4500
  );
}, 600);

pickNewPetTarget();
requestAnimationFrame(petLoop);
