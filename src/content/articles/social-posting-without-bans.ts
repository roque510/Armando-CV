import type { Article } from "../types";

const article: Article = {
  slug: "social-posting-without-bans",
  en: {
    title: "We lost an Instagram account for posting too fast. Here are the rules we use now",
    dek: "Automating social media for four small SaaS products taught me that the algorithm cares less about your content than about how human your account behaves.",
    blocks: [
      { t: "p", text: "In November one of my products, **Bevorah**, lost its Instagram account. No warning: the account was disabled because it looked automated. We were publishing good content, just too much of it, too regularly, too fast. Here is what I changed so it never happens to the other brands." },
      { t: "h2", text: "Why accounts get flagged" },
      { t: "p", text: "Platforms protect users from spam, and spam has a shape: bursts of posts, identical timing, many actions from a brand-new account, logins from several devices at once. A small business that schedules aggressively can look exactly like that." },
      { t: "h2", text: "The pacing rules" },
      { t: "ul", items: ["**One post per day per account**, at most. Never two in a row to \"catch up\" after a missed day.", "**Weekly caps per platform:** 7 on TikTok, 5 on Facebook, 4 on Instagram for a young account.", "**At least ~20 hours between posts** on the same account, with natural variation in the time.", "**No automated engagement.** No bots liking, following, commenting or sending DMs. A human spends ten minutes a day replying."] },
      { t: "callout", text: "If a missed day makes you want to post twice tomorrow, don't. Skip it. Consistency over weeks matters; a single day does not." },
      { t: "h2", text: "One machine, one browser profile per brand" },
      { t: "p", text: "We moved all posting to a single machine, with one browser profile per brand, each logged into only that brand's accounts. No more logging into the same account from three PCs. For Facebook and Instagram, the official tools (Meta Business Suite or the Graph API) are the safer path than driving the website." },
      { t: "h2", text: "Make the plan visible" },
      { t: "p", text: "Every post lives in one plan with its date, platform, caption and asset. A small dashboard shows what is scheduled, what was published (with the link) and warns when the plan breaks the pace. A daily health check opens each public profile logged out and flags anything that looks banned or private." },
      { t: "h2", text: "What I would tell another founder" },
      { t: "ol", items: ["Start slower than you think. Young accounts earn trust over weeks.", "Automate the boring parts (rendering, captions, the calendar), not the human parts (replies, likes).", "Measure account health daily, not only views.", "Keep a written rulebook, so every person and every tool follows the same limits."] },
      { t: "p", text: "Want a hand building a content pipeline that stays on the right side of the rules? [Write to me](mailto:roque09215@gmail.com)." },
    ],
  },
  es: {
    title: "Perdimos una cuenta de Instagram por publicar demasiado rápido. Estas son las reglas que usamos ahora",
    dek: "Automatizar redes para cuatro productos SaaS me enseñó que al algoritmo le importa menos tu contenido que qué tan humana se comporta tu cuenta.",
    blocks: [
      { t: "p", text: "En noviembre uno de mis productos, **Bevorah**, perdió su cuenta de Instagram. Sin aviso: la desactivaron porque parecía automatizada. El contenido era bueno, pero publicábamos demasiado, con demasiada regularidad y demasiado rápido. Esto es lo que cambié para que no le pase a las demás marcas." },
      { t: "h2", text: "Por qué marcan una cuenta" },
      { t: "p", text: "Las plataformas protegen a la gente del spam, y el spam tiene una forma: ráfagas de publicaciones, horarios idénticos, muchas acciones desde una cuenta nueva, sesiones abiertas en varios dispositivos a la vez. Un negocio pequeño que programa de forma agresiva puede verse exactamente así." },
      { t: "h2", text: "Las reglas de ritmo" },
      { t: "ul", items: ["**Una publicación al día por cuenta**, como máximo. Nunca dos seguidas para \"ponerse al día\".", "**Topes semanales por plataforma:** 7 en TikTok, 5 en Facebook y 4 en Instagram para una cuenta joven.", "**Al menos unas 20 horas entre publicaciones** de la misma cuenta, con variación natural en la hora.", "**Nada de interacción automática.** Ningún bot da likes, sigue, comenta ni manda mensajes. Una persona dedica diez minutos al día a responder."] },
      { t: "callout", text: "Si un día perdido te tienta a publicar dos mañana, no lo hagas. Sáltalo. Lo que cuenta es la constancia de semanas, no un día." },
      { t: "h2", text: "Una máquina y un perfil de navegador por marca" },
      { t: "p", text: "Movimos todas las publicaciones a una sola máquina, con un perfil de navegador por marca, cada uno con sesión solo en las cuentas de esa marca. Se acabó entrar a la misma cuenta desde tres PCs. Para Facebook e Instagram, las herramientas oficiales (Meta Business Suite o la Graph API) son más seguras que manejar la página web." },
      { t: "h2", text: "Que el plan se vea" },
      { t: "p", text: "Cada publicación vive en un solo plan con su fecha, plataforma, texto y archivo. Un panel muestra qué está programado, qué se publicó (con su link) y avisa cuando el plan rompe el ritmo. Un chequeo diario abre cada perfil público sin sesión y marca lo que parezca baneado o privado." },
      { t: "h2", text: "Lo que le diría a otro fundador" },
      { t: "ol", items: ["Empieza más lento de lo que crees. Las cuentas jóvenes ganan confianza en semanas.", "Automatiza lo aburrido (renders, textos, calendario), no lo humano (respuestas, likes).", "Mide la salud de la cuenta a diario, no solo las vistas.", "Ten las reglas por escrito, para que cada persona y cada herramienta respete los mismos límites."] },
      { t: "p", text: "¿Quieres ayuda para armar un sistema de contenido que no rompa las reglas? [Escríbeme](mailto:roque09215@gmail.com)." },
    ],
  },
};

export default article;
