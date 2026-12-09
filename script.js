// =====================================================
// Federico Moza — Bilingual Portfolio Script (ES / EN)
// =====================================================

const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.stack": "Stack",
    "nav.projects": "Proyectos",
    "nav.journey": "Trayectoria",
    "nav.contact": "Contacto",

    "hero.status": "Disponible para oportunidades Junior & proyectos",
    "hero.greeting": "Hola, soy",
    "hero.subtitle":
      "Diseño y construyo soluciones modernas que combinan infraestructura en la nube, ingeniería de datos e inteligencia artificial aplicada. Código limpio, aprendizaje continuo y enfoque práctico.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaContact": "Contactarme",

    "about.eyebrow": "Especialidades",
    "about.title": "Lo que construyo y en lo que me especializo",
    "about.desc":
      "Un perfil multidisciplinario orientado a conectar infraestructura en la nube, datos bien estructurados e inteligencia artificial en productos reales.",
    "about.cloudTitle": "Cloud Engineering",
    "about.cloudDesc":
      "Despliegue de servicios en la nube, contenedores con Docker, automatización CI/CD y buenas prácticas de infraestructura como código.",
    "about.dataTitle": "Data Engineering",
    "about.dataDesc":
      "Pipelines ETL/ELT, modelado de datos en SQL, procesamiento con Python y preparación de información lista para analítica y ML.",
    "about.aiTitle": "AI Engineering",
    "about.aiDesc":
      "Integración de modelos de lenguaje (LLMs), arquitecturas RAG, automatización inteligente y prototipado de soluciones de Machine Learning.",
    "about.devTitle": "Junior Development",
    "about.devDesc":
      "Desarrollo de APIs limpias, scripts de automatización y aplicaciones web con control de versiones, documentación clara y enfoque en calidad.",

    "stack.eyebrow": "Herramientas",
    "stack.title": "Stack Tecnológico",
    "stack.desc":
      "Tecnologías base con las que trabajo y continúo profundizando en proyectos prácticos.",
    "stack.cloud": "Cloud & DevOps",
    "stack.data": "Data Engineering",
    "stack.ai": "AI & Machine Learning",
    "stack.dev": "Desarrollo / Software",

    "projects.eyebrow": "Portafolio",
    "projects.title": "Proyectos Destacados",
    "projects.desc":
      "Proyectos prácticos publicados en GitHub con código modular, contenedores Docker y validación continua en GitHub Actions.",
    "projects.liveTag": "Open Source",
    "projects.liveDemoBadge": "Ejecutable en vivo",
    "projects.tryLive": "🚀 Probar en vivo",
    "projects.p9Title": "Real-Time Cloud & AI Pipeline Simulator",
    "projects.p9Desc":
      "Simulador animado en tiempo real de arquitectura AWS (API Gateway → SQS → Lambda → S3 → AI) con picos de tráfico 3x, Chaos Engineering, auto-escalado y logs JSON.",
    "projects.p10Title": "Power BI Enterprise Retail Analytics",
    "projects.p10Desc":
      "Proyecto experto de Power BI: Modelo Estrella Kimball, medidas DAX (YoY %, YTD, ABC Pareto), Power Query M, RLS y Dashboard Ejecutivo interactivo con inspector DAX.",
    "projects.p7Title": "AWS Cost & FinOps Estimator",
    "projects.p7Desc":
      "Simulador web interactivo para estimar costos mensuales y anuales en AWS (USD y COP), con presets de arquitectura, recomendaciones FinOps y exportación JSON/CSV.",
    "projects.p8Title": "AI Data Explorer & Quality Studio",
    "projects.p8Desc":
      "Estudio interactivo en el navegador para subir o explorar datasets CSV, auditar Data Quality, visualizar gráficos agrupados y consultar insights en lenguaje natural.",
    "projects.p1Title": "Cloud ETL Data Pipeline",
    "projects.p1Desc":
      "Pipeline ETL en Python que ingesta datos climáticos desde Open-Meteo API, los valida y carga en SQLite con exportación opcional a AWS S3 y consultas analíticas SQL.",
    "projects.p2Title": "AI Knowledge Assistant (RAG)",
    "projects.p2Desc":
      "API REST de Retrieval-Augmented Generation con FastAPI, recuperación TF-IDF por similitud coseno, citas verificables y soporte opcional para LLMs.",
    "projects.p3Title": "AWS IaC Cloud Starter",
    "projects.p3Desc":
      "Infraestructura en AWS con Terraform (VPC, S3 Data Lake cifrado, ECR e IAM de mínimo privilegio), microservicio contenedorizado y validación CI en GitHub Actions.",
    "projects.p4Title": "Fintech Transactions API",
    "projects.p4Desc":
      "API REST Fintech con FastAPI y ledger SQL: protección de sobregiros, autenticación por API Key, alertas de anomalías financieras y resumen de flujo de caja.",
    "projects.p5Title": "E-Commerce Data Quality & BI",
    "projects.p5Desc":
      "Motor de calidad de datos con cuarentena de registros sucios, modelo dimensional Star Schema en SQL y generación automática de KPIs ejecutivos en COP.",
    "projects.p6Title": "AWS Serverless Order Processor",
    "projects.p6Desc":
      "Procesador de órdenes orientado a eventos con AWS Lambda, SQS + Dead-Letter Queue y plantilla SAM: idempotencia, fallos parciales por lote y logs JSON.",
    "projects.viewRepo": "Ver en GitHub",

    "journey.eyebrow": "Experiencia & Formación",
    "journey.title": "Trayectoria, Investigación y Educación",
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

    "contact.eyebrow": "Conectemos",
    "contact.title": "¿Tienes un proyecto o una oportunidad Junior?",
    "contact.desc":
      "Estoy abierto a oportunidades en desarrollo junior, ingeniería cloud, datos e inteligencia artificial. ¡Hablemos!",
    "contact.emailBtn": "Enviar correo",

    "footer.rights": "Hecho con código limpio y alojado en GitHub Pages.",
    "footer.top": "Volver arriba ↑"
  },
  en: {
    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.projects": "Projects",
    "nav.journey": "Journey",
    "nav.contact": "Contact",

    "hero.status": "Open to Junior opportunities & projects",
    "hero.greeting": "Hi, I'm",
    "hero.subtitle":
      "I design and build modern solutions combining cloud infrastructure, data engineering, and applied AI. Clean code, continuous learning, and a practical mindset.",
    "hero.ctaProjects": "View projects",
    "hero.ctaContact": "Get in touch",

    "about.eyebrow": "Focus Areas",
    "about.title": "What I build & specialize in",
    "about.desc":
      "A multidisciplinary profile focused on connecting cloud infrastructure, well-structured data, and artificial intelligence into real-world products.",
    "about.cloudTitle": "Cloud Engineering",
    "about.cloudDesc":
      "Cloud service deployments, Docker containerization, CI/CD automation, and Infrastructure as Code best practices.",
    "about.dataTitle": "Data Engineering",
    "about.dataDesc":
      "ETL/ELT pipelines, SQL data modeling, Python data processing, and preparing reliable datasets for analytics and ML.",
    "about.aiTitle": "AI Engineering",
    "about.aiDesc":
      "Large Language Model (LLM) integration, RAG architectures, intelligent automation, and applied Machine Learning prototypes.",
    "about.devTitle": "Junior Development",
    "about.devDesc":
      "Building clean APIs, automation scripts, and web applications with version control, clear documentation, and quality focus.",

    "stack.eyebrow": "Toolkit",
    "stack.title": "Tech Stack",
    "stack.desc":
      "Core technologies I work with and keep sharpening through hands-on projects.",
    "stack.cloud": "Cloud & DevOps",
    "stack.data": "Data Engineering",
    "stack.ai": "AI & Machine Learning",
    "stack.dev": "Software Development",

    "projects.eyebrow": "Portfolio",
    "projects.title": "Featured Projects",
    "projects.desc":
      "Hands-on projects published on GitHub with modular code, Docker containers, and continuous validation via GitHub Actions.",
    "projects.liveTag": "Open Source",
    "projects.liveDemoBadge": "Live Interactive",
    "projects.tryLive": "🚀 Try Live Demo",
    "projects.p9Title": "Real-Time Cloud & AI Pipeline Simulator",
    "projects.p9Desc":
      "Live 60fps streaming simulator of an AWS + AI pipeline (API Gateway → SQS → Lambda → S3 → AI) featuring 3x traffic spikes, Chaos Engineering, auto-scaling & JSON logs.",
    "projects.p10Title": "Power BI Enterprise Retail Analytics",
    "projects.p10Desc":
      "Expert Power BI analytics project: Kimball Star Schema, advanced DAX (YoY %, YTD, ABC Pareto), Power Query M, RLS & live executive dashboard with DAX inspector.",
    "projects.p7Title": "AWS Cost & FinOps Estimator",
    "projects.p7Desc":
      "Interactive web simulator estimating monthly & annual AWS cloud costs (USD & COP) with architecture presets, FinOps tips, and JSON/CSV export.",
    "projects.p8Title": "AI Data Explorer & Quality Studio",
    "projects.p8Desc":
      "Browser-based analytics studio to explore or upload CSV datasets, run Data Quality audits, render grouped charts, and query NL statistical insights.",
    "projects.p1Title": "Cloud ETL Data Pipeline",
    "projects.p1Desc":
      "Python ETL pipeline ingesting live weather data from the Open-Meteo API, validating records into SQLite with optional AWS S3 export and SQL analytics.",
    "projects.p2Title": "AI Knowledge Assistant (RAG)",
    "projects.p2Desc":
      "Retrieval-Augmented Generation REST API built with FastAPI, TF-IDF cosine-similarity search, verifiable citations, and optional LLM synthesis.",
    "projects.p3Title": "AWS IaC Cloud Starter",
    "projects.p3Desc":
      "AWS infrastructure with Terraform (VPC, encrypted S3 Data Lake, ECR & least-privilege IAM), containerized microservice, and GitHub Actions CI validation.",
    "projects.p4Title": "Fintech Transactions API",
    "projects.p4Desc":
      "Fintech REST API built with FastAPI and SQL ledger: overdraft protection, API-key authentication, financial anomaly flagging, and cash-flow summaries.",
    "projects.p5Title": "E-Commerce Data Quality & BI",
    "projects.p5Desc":
      "Data quality engine with record quarantine, SQL Star Schema dimensional warehouse, and automated executive BI KPI reporting.",
    "projects.p6Title": "AWS Serverless Order Processor",
    "projects.p6Desc":
      "Event-driven AWS Lambda + SQS + DLQ order processor with AWS SAM IaC, idempotency checks, partial batch failure handling, and structured JSON logs.",
    "projects.viewRepo": "View on GitHub",

    "journey.eyebrow": "Experience & Education",
    "journey.title": "Journey, Research & Education",
    "journey.t1Date": "Present · Independent Projects",
    "journey.t1Title": "Independent Cloud, Data, BI & AI Engineering Projects",
    "journey.t1Desc":
      "Designing, building, and deploying end-to-end hands-on solutions: ETL pipelines, Power BI executive dashboards (DAX/M), FastAPI REST services, RAG assistants, Terraform IaC, and AWS Serverless architectures.",
    "journey.t2Date": "Experience · Applied Research",
    "journey.t2Title": "Research Group (Semillero de Investigación) — Universidad Sergio Arboleda",
    "journey.t2Desc":
      "Active member of an academic research group, developing applied data analysis, technical documentation, prototyping, and collaborative research skills.",
    "journey.t3Date": "Higher Education · Colombia",
    "journey.t3Title": "Universidad Sergio Arboleda",
    "journey.t3Desc":
      "University education complemented by hands-on specialization in Cloud Engineering (AWS), Data Engineering, Business Intelligence (Power BI), and Applied AI.",

    "contact.eyebrow": "Let's Connect",
    "contact.title": "Have a project or a Junior role in mind?",
    "contact.desc":
      "I'm open to opportunities in junior software development, cloud engineering, data engineering, and AI. Let's talk!",
    "contact.emailBtn": "Send email",

    "footer.rights": "Built with clean code and hosted on GitHub Pages.",
    "footer.top": "Back to top ↑"
  }
};

// Language handling
const langToggle = document.getElementById("langToggle");
const langEs = document.getElementById("langEs");
const langEn = document.getElementById("langEn");

let currentLang = localStorage.getItem("fm_lang") || "es";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("fm_lang", lang);
  document.documentElement.lang = lang;

  const dict = translations[lang] || translations.es;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  langEs.classList.toggle("lang-active", lang === "es");
  langEn.classList.toggle("lang-active", lang === "en");
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "es" ? "en" : "es");
});

applyLanguage(currentLang);

// Theme handling
const themeToggle = document.getElementById("themeToggle");
const sunIcon = document.getElementById("themeIconSun");
const moonIcon = document.getElementById("themeIconMoon");

let currentTheme = localStorage.getItem("fm_theme") || "dark";

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("fm_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
  sunIcon.classList.toggle("hidden", theme === "dark");
  moonIcon.classList.toggle("hidden", theme === "light");
}

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyTheme(currentTheme);

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
