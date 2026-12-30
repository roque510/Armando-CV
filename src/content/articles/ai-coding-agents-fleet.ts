import type { Article } from "../types";

const updateCode = `// The worker only swaps builds when nothing is running.
async function maybeUpdate(target: string) {
  if (runner.busy()) return later(target);          // retry every minute
  const dir = await stage(await download(target));   // fresh folder, never in place
  await npmCi(dir);
  await smokeImport(dir);                            // refuse a build that cannot boot
  await swapWithBackup(dir);                         // old build kept as *.prev
  process.exit(UPDATE_EXIT_CODE);                    // supervisor starts the new one
}`;

const article: Article = {
  slug: "ai-coding-agents-fleet",
  en: {
    title: "Running a fleet of AI coding agents across my own machines",
    dek: "What I learned building Pilot: a small hub that hands real engineering tasks to Claude Code agents on four PCs, and the guardrails that make it safe to leave running.",
    blocks: [
      { t: "p", text: "Most AI coding demos are one person, one chat, one repo. My week looks different: four products, two of them live, and more tasks than hours. So I built **Pilot**, a hub that queues work and hands it to AI coding agents running on my own machines: a desktop, a laptop, a Surface and a Mac. The agents write code, open pull requests, and I review and merge." },
      { t: "h2", text: "The architecture is boring on purpose" },
      { t: "ul", items: ["**One hub** (TypeScript, SQLite, a WebSocket endpoint) that owns the queue and the history.", "**A worker per machine** that connects out to the hub, reports health, and runs one agent session at a time.", "**Humans stay in the loop through pull requests**, not through a dashboard full of buttons. If it is not in a PR, it did not happen."] },
      { t: "p", text: "Workers dial out, so no PC needs an open port. The hub is a single Docker container behind Caddy on a small VPS." },
      { t: "h2", text: "Lesson 1: agents need a definition of done" },
      { t: "p", text: "An agent told to \"fix the check-in bug\" will happily stop at \"I think this works\". Every task now ends with the same contract: run the tests, run the app, take a screenshot of the change, push a branch, open a PR with what was verified and what was not. Honest reports beat confident ones." },
      { t: "h2", text: "Lesson 2: ask before anything irreversible" },
      { t: "p", text: "Agents can read and write code freely. They cannot delete data, run migrations, touch secrets, spend money or force-push without asking. Those questions go to a single place and get answered from my standing instructions, or by me from my phone. That one rule removed every scary moment." },
      { t: "callout", text: "The best guardrail is a short list of things that always require a human, enforced by the tooling rather than by the prompt." },
      { t: "h2", text: "Lesson 3: self-updating workers need a way back" },
      { t: "p", text: "Updating four machines by hand got old fast, so workers update themselves when the hub announces a newer bundle. The trick is to never update in the middle of a task and to keep the previous build around:" },
      { t: "code", file: "worker/selfupdate.ts", lang: "ts", code: updateCode },
      { t: "p", text: "If the new build dies three times in a minute, the supervisor restores the `.prev` copy. I have needed it exactly once, which is once more than zero." },
      { t: "h2", text: "What it changed" },
      { t: "ul", items: ["Small, well-scoped tasks ship the same day, reviewed like any teammate's PR.", "I spend my time on product decisions and review, not on typing boilerplate.", "Every change has a branch, a description and evidence, which makes clients and future me happier."] },
      { t: "p", text: "If you are hiring someone who can design systems like this and still ship the product on top, [let's talk](mailto:roque09215@gmail.com)." },
    ],
  },
  es: {
    title: "Cómo manejo una flota de agentes de IA que programan en mis propias computadoras",
    dek: "Lo que aprendí construyendo Pilot: un hub pequeño que reparte tareas reales de ingeniería a agentes de Claude Code en cuatro PCs, y las reglas que lo hacen seguro.",
    blocks: [
      { t: "p", text: "Casi todas las demos de IA que programa son una persona, un chat y un repo. Mi semana es distinta: cuatro productos, dos en producción, y más tareas que horas. Por eso construí **Pilot**, un hub que encola trabajo y se lo pasa a agentes de IA en mis propias máquinas: un escritorio, una laptop, una Surface y una Mac. Los agentes escriben el código y abren pull requests; yo reviso y hago merge." },
      { t: "h2", text: "Una arquitectura aburrida a propósito" },
      { t: "ul", items: ["**Un hub** (TypeScript, SQLite y un endpoint WebSocket) dueño de la cola y del historial.", "**Un worker por máquina** que se conecta al hub, reporta su estado y corre una sesión de agente a la vez.", "**Las personas revisan por pull requests**, no desde un panel lleno de botones. Si no está en un PR, no pasó."] },
      { t: "p", text: "Los workers se conectan hacia afuera, así que ninguna PC abre puertos. El hub es un solo contenedor Docker detrás de Caddy en un VPS pequeño." },
      { t: "h2", text: "Lección 1: el agente necesita saber cuándo terminó" },
      { t: "p", text: "Un agente al que le dices \"arregla el bug del check-in\" se detiene feliz en \"creo que ya funciona\". Ahora cada tarea termina con el mismo contrato: correr las pruebas, abrir la app, tomar captura del cambio, subir una rama y abrir un PR que diga qué se verificó y qué no. Un reporte honesto vale más que uno seguro de sí mismo." },
      { t: "h2", text: "Lección 2: preguntar antes de lo irreversible" },
      { t: "p", text: "Los agentes leen y escriben código libremente. No pueden borrar datos, correr migraciones, tocar secretos, gastar dinero ni hacer force-push sin preguntar. Esas preguntas llegan a un solo lugar y se responden con mis instrucciones o desde mi teléfono. Esa regla eliminó todos los sustos." },
      { t: "callout", text: "La mejor protección es una lista corta de cosas que siempre requieren a una persona, aplicada por las herramientas y no solo por el prompt." },
      { t: "h2", text: "Lección 3: los workers que se actualizan solos necesitan marcha atrás" },
      { t: "p", text: "Actualizar cuatro máquinas a mano cansa rápido, así que los workers se actualizan solos cuando el hub anuncia una versión nueva. La clave: nunca actualizar a mitad de una tarea y guardar la versión anterior:" },
      { t: "code", file: "worker/selfupdate.ts", lang: "ts", code: updateCode },
      { t: "p", text: "Si la versión nueva se cae tres veces en un minuto, el supervisor restaura la copia `.prev`. La he necesitado una sola vez, que es una más que cero." },
      { t: "h2", text: "Qué cambió" },
      { t: "ul", items: ["Las tareas pequeñas y bien definidas salen el mismo día, revisadas como el PR de cualquier compañero.", "Dedico mi tiempo a decisiones de producto y a revisar, no a escribir código repetitivo.", "Cada cambio tiene su rama, su descripción y su evidencia."] },
      { t: "p", text: "Si buscas a alguien que diseñe sistemas así y además saque el producto adelante, [hablemos](mailto:roque09215@gmail.com)." },
    ],
  },
};

export default article;
