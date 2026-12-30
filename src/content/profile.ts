// Content for the About, Skills, Experience, Work and Contact pages. Mirrors the resume (Dec 2026).

export type Loc = "en" | "es";
type L = Record<Loc, string>;

export const EMAIL = "roque09215@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/armando-roque-547914133/";
export const GITHUB = "https://github.com/roque510";
export const RESUME: Record<Loc, string> = {
  en: "/Armando-Roque-Resume-2026.pdf",
  es: "/Armando-Roque-CV-2026-ES.pdf",
};
export const RESUME_NAME: Record<Loc, string> = {
  en: "Armando Roque - Resume 2026.pdf",
  es: "Armando Roque - CV 2026.pdf",
};

export const PAGES: Record<"about" | "skills" | "experience" | "work" | "contact", { eyebrow: L; title: L; lede: L }> = {
  about: {
    eyebrow: { en: "About", es: "Sobre mí" },
    title: { en: "Engineer who ships. Founder who builds.", es: "Ingeniero que entrega. Fundador que construye." },
    lede: {
      en: "Senior full-stack engineer with 13+ years shipping production software, and the founder behind several multi-tenant SaaS products. I take products from an empty repo to paying customers.",
      es: "Ingeniero full-stack senior con más de 13 años lanzando software en producción, y fundador de varios productos SaaS multi-tenant. Llevo productos desde un repositorio vacío hasta clientes que pagan.",
    },
  },
  skills: {
    eyebrow: { en: "Skills", es: "Habilidades" },
    title: { en: "The stack I ship with", es: "El stack con el que trabajo" },
    lede: {
      en: "Strongest in TypeScript, React / Next.js, Node.js and PostgreSQL, with payments experience from fintech and AI in production.",
      es: "Mi fuerte es TypeScript, React / Next.js, Node.js y PostgreSQL, con experiencia en pagos (fintech) e IA en producción.",
    },
  },
  experience: {
    eyebrow: { en: "Experience", es: "Experiencia" },
    title: { en: "13+ years, from first commit to production", es: "Más de 13 años, del primer commit a producción" },
    lede: {
      en: "My own products first, then the teams I have built software for.",
      es: "Primero mis propios productos, luego los equipos para los que he construido software.",
    },
  },
  work: {
    eyebrow: { en: "Work", es: "Trabajo" },
    title: { en: "Products I built and run", es: "Productos que construí y opero" },
    lede: {
      en: "Every product here is mine: designed, built, deployed and sold end to end.",
      es: "Cada producto aquí es mío: diseñado, construido, desplegado y vendido de principio a fin.",
    },
  },
  contact: {
    eyebrow: { en: "Contact", es: "Contacto" },
    title: { en: "Let's build something", es: "Construyamos algo" },
    lede: {
      en: "Open to remote senior and founding-engineer roles. Email is the fastest way to reach me; I read every message.",
      es: "Disponible para roles remotos de ingeniero senior o fundador. El correo es la forma más rápida de contactarme; leo todos los mensajes.",
    },
  },
};

export const FACTS: { k: L; v: L }[] = [
  { k: { en: "Experience", es: "Experiencia" }, v: { en: "13+ years", es: "Más de 13 años" } },
  { k: { en: "Location", es: "Ubicación" }, v: { en: "Honduras · remote", es: "Honduras · remoto" } },
  { k: { en: "Timezone", es: "Zona horaria" }, v: { en: "UTC‑6, full US overlap", es: "UTC‑6, horario de EE. UU." } },
  { k: { en: "Languages", es: "Idiomas" }, v: { en: "English (fluent) · Spanish (native)", es: "Inglés (fluido) · Español (nativo)" } },
  { k: { en: "Education", es: "Educación" }, v: { en: "B.Sc. Computer Science, Universidad Católica de Honduras", es: "Ingeniería en Ciencias de la Computación, Universidad Católica de Honduras" } },
  { k: { en: "Looking for", es: "Busco" }, v: { en: "Remote senior or founding-engineer roles", es: "Roles remotos de ingeniero senior o fundador" } },
];

export const ABOUT: L[] = [
  {
    en: "I got tired of handing finished code over a wall, so I started building and shipping my own products. Today I do both, and each makes the other sharper.",
    es: "Me cansé de entregar código terminado sin ver qué pasaba después, así que empecé a construir y lanzar mis propios productos. Hoy hago ambas cosas, y cada una mejora a la otra.",
  },
  {
    en: "As an engineer I own the whole path: architecture, data model, payments, integrations, infrastructure and deploy. As a founder I have taken products like Forzive, Bevorah, Playflow and Gocaba from a blank repository to launch, making the pricing and product calls myself.",
    es: "Como ingeniero soy dueño de todo el camino: arquitectura, modelo de datos, pagos, integraciones, infraestructura y despliegue. Como fundador he llevado productos como Forzive, Bevorah, Playflow y Gocaba desde un repositorio vacío hasta su lanzamiento, decidiendo yo mismo precios y producto.",
  },
  {
    en: "I build with AI every day: shipping LLM features to users and running AI coding agents on a platform I designed, which lets me deliver at the pace of a small team.",
    es: "Trabajo con IA todos los días: lanzo funciones con LLM a usuarios y uso agentes de IA que programan en una plataforma que diseñé, lo que me permite entregar al ritmo de un equipo pequeño.",
  },
];

export const SKILLS: { group: L; items: string[] }[] = [
  { group: { en: "Core", es: "Principal" }, items: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "PostgreSQL", "Prisma"] },
  { group: { en: "Frontend & mobile", es: "Frontend y móvil" }, items: ["Vue 3", "Angular", "React Native", "Flutter", "TanStack", "Tailwind", "PWAs", "i18n"] },
  { group: { en: "Backend & data", es: "Backend y datos" }, items: ["Express", "REST", "GraphQL", "WebSockets", "Socket.io", "Redis", "Firebase", "SQLite", "Python", "C#"] },
  { group: { en: "AI", es: "IA" }, items: ["Claude API", "OpenAI", "LangChain", "Ollama", "MCP", "AI coding agents"] },
  { group: { en: "Platform & payments", es: "Plataforma y pagos" }, items: ["AWS", "Docker", "GitHub Actions", "Cloudflare", "Vercel", "Stripe", "Playwright"] },
  { group: { en: "Hardware & integrations", es: "Hardware e integraciones" }, items: ["ZKTeco biometrics", "Twilio", "Resend", "Discord", "Alexa skills", "Home Assistant"] },
];

export const STRENGTHS: { t: L; d: L }[] = [
  { t: { en: "Multi-tenant SaaS", es: "SaaS multi-tenant" }, d: { en: "Subdomains per tenant, isolation in the data model, plan tiers in code.", es: "Subdominio por cliente, aislamiento en el modelo de datos, planes aplicados en código." } },
  { t: { en: "Payments", es: "Pagos" }, d: { en: "Stripe billing and subscriptions; reconciliation work on an enterprise payments platform.", es: "Cobros y suscripciones con Stripe; conciliación en una plataforma de pagos empresarial." } },
  { t: { en: "AI in production", es: "IA en producción" }, d: { en: "Claude and OpenAI features for users, plus my own agent platform for engineering work.", es: "Funciones con Claude y OpenAI para usuarios, y mi propia plataforma de agentes para programar." } },
  { t: { en: "Hardware + web", es: "Hardware + web" }, d: { en: "Biometric door access, voice and messaging integrations wired into web apps.", es: "Acceso biométrico, voz y mensajería integrados en aplicaciones web." } },
];

export type Job = { co: string; role: L; when: string; ctx?: L; points: L[]; own?: boolean };
export const JOBS: Job[] = [
  { co: "Forzive", own: true, role: { en: "Co-founder & Lead Engineer", es: "Cofundador e ingeniero líder" }, when: "2024 – Present", ctx: { en: "Multi-tenant SaaS for gym and studio owners in Central America", es: "SaaS multi-tenant para dueños de gimnasios en Centroamérica" }, points: [
    { en: "Architected the platform on Next.js, Prisma and PostgreSQL with per-gym subdomains, i18n and plan tiers enforced in code.", es: "Diseñé la plataforma en Next.js, Prisma y PostgreSQL con subdominio por gimnasio, i18n y planes aplicados en código." },
    { en: "Integrated ZKTeco biometric door access through a multi-tenant API, with a device simulator for testing.", es: "Integré acceso biométrico ZKTeco mediante una API multi-tenant, con un simulador del dispositivo para pruebas." },
    { en: "Built an AI workout planner on the Claude API and real-time updates with LISTEN/NOTIFY, Socket.io and Redis.", es: "Construí un planificador de entrenamientos con la API de Claude y tiempo real con LISTEN/NOTIFY, Socket.io y Redis." },
  ] },
  { co: "Bevorah", own: true, role: { en: "Founder & Engineer", es: "Fundador e ingeniero" }, when: "2026 – Present", ctx: { en: "Property-management SaaS for landlords", es: "SaaS de administración de alquileres" }, points: [
    { en: "Multi-tenant Next.js + PostgreSQL product: units, tenants, signed contracts, documents, maintenance and rent tracking.", es: "Producto multi-tenant en Next.js + PostgreSQL: unidades, inquilinos, contratos firmados, documentos, mantenimiento y rentas." },
    { en: "Stripe card payments alongside cash and transfers with receipt review; ran go-to-market myself.", es: "Pagos con tarjeta vía Stripe junto con efectivo y transferencias con comprobante; llevé el lanzamiento yo mismo." },
  ] },
  { co: "Playflow", own: true, role: { en: "Founder & Full-Stack Engineer", es: "Fundador e ingeniero full-stack" }, when: "2024 – Present", ctx: { en: "Tournament platform for clubs", es: "Plataforma de torneos para clubes" }, points: [
    { en: "Brackets, scheduling and multi-category tournaments on Next.js and Firebase; Stripe subscriptions and a club CRM.", es: "Llaves, calendario y torneos multicategoría en Next.js y Firebase; suscripciones con Stripe y CRM de clubes." },
  ] },
  { co: "Qualpay", role: { en: "Full Stack Engineer", es: "Ingeniero full-stack" }, when: "2024 – 2025", ctx: { en: "Enterprise payments platform", es: "Plataforma de pagos empresarial" }, points: [
    { en: "Improved real-time payment reporting and reconciliation tools; modernized an Angular + TypeScript frontend and extended the reconciliation APIs.", es: "Mejoré los reportes de pagos en tiempo real y la conciliación; modernicé un frontend en Angular + TypeScript y amplié sus APIs." },
  ] },
  { co: "Condoit", role: { en: "Senior Next.js Developer", es: "Desarrollador Next.js senior" }, when: "2023", points: [
    { en: "As the sole developer, built an admin, project and subscription platform from scratch and took it to production in under 3 months.", es: "Como único desarrollador, construí desde cero una plataforma de administración, proyectos y suscripciones y la llevé a producción en menos de 3 meses." },
  ] },
  { co: "AnswersNow", role: { en: "Senior React Developer", es: "Desarrollador React senior" }, when: "2023", points: [
    { en: "Real-time scheduling platform for clinicians in React and TypeScript with Stripe payments; PostgreSQL tuning; HIPAA data handling.", es: "Plataforma de agendamiento en tiempo real para clínicos en React y TypeScript con Stripe; optimización de PostgreSQL; manejo de datos bajo HIPAA." },
  ] },
  { co: "InnovateTech Solutions", role: { en: "Frontend Developer", es: "Desarrollador frontend" }, when: "2022 – 2023", points: [
    { en: "Vue 3 e-commerce and inventory dashboard used by 10,000+ daily active users.", es: "Panel de e-commerce e inventario en Vue 3 usado por más de 10,000 usuarios activos diarios." },
  ] },
  { co: "Mercer, PartnerHero, San Services", role: { en: "Full Stack Developer", es: "Desarrollador full-stack" }, when: "2013 – 2022", points: [
    { en: "CRMs, real-time sales dashboards and operator tooling with React, Node.js and Firebase.", es: "CRMs, tableros de ventas en tiempo real y herramientas internas con React, Node.js y Firebase." },
  ] },
];

export const WORK: { key: string; name: string; url?: string; img: string; caseSlug?: string; tag: L; blurb: L }[] = [
  { key: "forzive", name: "Forzive", url: "https://forzive.com", img: "/projects/forzive.jpg", caseSlug: "forzive", tag: { en: "Gym SaaS · 2024", es: "SaaS de gimnasios · 2024" }, blurb: { en: "Memberships, booking, payments, biometric door access and an AI workout planner.", es: "Membresías, reservas, pagos, acceso biométrico y un planificador con IA." } },
  { key: "bevorah", name: "Bevorah", url: "https://bevorah.com", img: "/projects/bevorah.jpg", tag: { en: "Rentals SaaS · 2026", es: "SaaS de alquileres · 2026" }, blurb: { en: "Rent, repairs and tenants in one app for landlords; cash, transfers or cards.", es: "Rentas, reparaciones e inquilinos en una app para dueños; efectivo, transferencia o tarjeta." } },
  { key: "playflow", name: "Playflow", url: "https://playflow-games.com", img: "/projects/playflow.jpg", caseSlug: "playflow", tag: { en: "Tournaments · 2024", es: "Torneos · 2024" }, blurb: { en: "Brackets, scheduling and club management for sports organizations.", es: "Llaves, calendario y gestión de clubes para organizaciones deportivas." } },
  { key: "gocaba", name: "Gocaba", url: "https://gocaba.app", img: "/projects/gocaba.jpg", tag: { en: "Hospitality · 2026", es: "Hospedaje · 2026" }, blurb: { en: "Front desk, cleaning, payments and guest requests for properties, in one panel.", es: "Recepción, limpieza, pagos y solicitudes de huéspedes en un solo panel." } },
  { key: "pilot", name: "Pilot", img: "/projects/pilot.jpg", tag: { en: "Internal platform · 2026", es: "Plataforma interna · 2026" }, blurb: { en: "My AI agent platform: agents take engineering tasks across my machines and open pull requests for review.", es: "Mi plataforma de agentes de IA: toman tareas de ingeniería en mis máquinas y abren pull requests para revisión." } },
];

export const UI: Record<string, L> = {
  facts: { en: "At a glance", es: "En resumen" },
  strengths: { en: "What I'm best at", es: "En qué soy mejor" },
  own: { en: "Own product", es: "Producto propio" },
  visit: { en: "Visit site", es: "Ver sitio" },
  caseStudy: { en: "Case study", es: "Caso de estudio" },
  resume: { en: "Download resume (PDF)", es: "Descargar CV (PDF)" },
  email: { en: "Email", es: "Correo" },
  cta: { en: "Hiring a senior or founding engineer?", es: "¿Buscas un ingeniero senior o fundador?" },
  talk: { en: "Let's talk", es: "Hablemos" },
};
