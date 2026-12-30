import { Link } from "@/i18n/navigation";
import {
  ABOUT, EMAIL, FACTS, GITHUB, JOBS, LINKEDIN, PAGES, RESUME, RESUME_NAME, SKILLS, STRENGTHS, UI, WORK, type Loc,
} from "@/content/profile";
import s from "./SectionPage.module.css";

export type SectionKey = keyof typeof PAGES;

function Cta({ l }: { l: Loc }) {
  return (
    <a className={s.cta} href={`mailto:${EMAIL}`}>
      <span>{UI.cta[l]}</span>
      <b>{UI.talk[l]} →</b>
    </a>
  );
}

function About({ l }: { l: Loc }) {
  return (
    <div className={s.split}>
      <div className={s.prose}>{ABOUT.map((p) => <p key={p.en}>{p[l]}</p>)}</div>
      <aside className={s.card}>
        <h2 className={s.h2}>{UI.facts[l]}</h2>
        <dl className={s.facts}>
          {FACTS.map((f) => (
            <div key={f.k.en}><dt>{f.k[l]}</dt><dd>{f.v[l]}</dd></div>
          ))}
        </dl>
        <a className={s.btn} href={RESUME[l]} download={RESUME_NAME[l]}>{UI.resume[l]}</a>
      </aside>
    </div>
  );
}

function Skills({ l }: { l: Loc }) {
  return (
    <>
      <div className={s.grid2}>
        {SKILLS.map((g) => (
          <section key={g.group.en} className={s.card}>
            <h2 className={s.h2}>{g.group[l]}</h2>
            <div className={s.pills}>{g.items.map((x) => <span key={x}>{x}</span>)}</div>
          </section>
        ))}
      </div>
      <h2 className={`${s.h2} ${s.sub}`}>{UI.strengths[l]}</h2>
      <div className={s.grid4}>
        {STRENGTHS.map((x) => (
          <div key={x.t.en} className={s.card}><b className={s.cardTitle}>{x.t[l]}</b><p className={s.muted}>{x.d[l]}</p></div>
        ))}
      </div>
    </>
  );
}

function Experience({ l }: { l: Loc }) {
  return (
    <ol className={s.timeline}>
      {JOBS.map((j) => (
        <li key={j.co} className={s.job}>
          <div className={s.jobHead}>
            <div>
              <b className={s.cardTitle}>{j.co}</b> <span className={s.muted}>— {j.role[l]}</span>
              {j.own && <span className={s.badge}>{UI.own[l]}</span>}
            </div>
            <span className={s.when}>{l === "es" ? j.when.replace("Present", "Hoy") : j.when}</span>
          </div>
          {j.ctx && <div className={s.ctx}>{j.ctx[l]}</div>}
          <ul>{j.points.map((p) => <li key={p.en}>{p[l]}</li>)}</ul>
        </li>
      ))}
    </ol>
  );
}

function Work({ l }: { l: Loc }) {
  return (
    <div className={s.work}>
      {WORK.map((w) => (
        <article key={w.key} className={`${s.card} ${s.project}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={w.img} alt={w.name} loading="lazy" width={1280} height={800} />
          <div className={s.projectBody}>
            <span className={s.ctx}>{w.tag[l]}</span>
            <h2 className={s.projectTitle}>{w.name}</h2>
            <p className={s.muted}>{w.blurb[l]}</p>
            <div className={s.row}>
              {w.caseSlug && <Link className={`${s.btn} ${s.primary}`} href={`/work/${w.caseSlug}`}>{UI.caseStudy[l]}</Link>}
              {w.url && <a className={s.btn} href={w.url} target="_blank" rel="noopener noreferrer">{UI.visit[l]} ↗</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function Contact({ l }: { l: Loc }) {
  const items = [
    { k: UI.email[l], v: EMAIL, href: `mailto:${EMAIL}` },
    { k: "LinkedIn", v: "linkedin.com/in/armando-roque-547914133", href: LINKEDIN },
    { k: "GitHub", v: "github.com/roque510", href: GITHUB },
  ];
  return (
    <div className={s.grid3}>
      {items.map((x) => (
        <a key={x.k} className={`${s.card} ${s.contact}`} href={x.href} target={x.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          <span className={s.ctx}>{x.k}</span>
          <b className={s.cardTitle}>{x.v}</b>
        </a>
      ))}
      <a className={`${s.card} ${s.contact}`} href={RESUME[l]} download={RESUME_NAME[l]}>
        <span className={s.ctx}>PDF</span>
        <b className={s.cardTitle}>{UI.resume[l]}</b>
      </a>
    </div>
  );
}

const BODY: Record<SectionKey, (p: { l: Loc }) => React.ReactNode> = {
  about: About, skills: Skills, experience: Experience, work: Work, contact: Contact,
};

export default function SectionPage({ section, locale }: { section: SectionKey; locale: string }) {
  const l: Loc = locale === "es" ? "es" : "en";
  const page = PAGES[section];
  const Body = BODY[section];
  return (
    <div className={`wrap ${s.page}`}>
      <header className={s.head}>
        <span className={s.eyebrow}>{page.eyebrow[l]}</span>
        <h1 className={s.title}>{page.title[l]}</h1>
        <p className={s.lede}>{page.lede[l]}</p>
      </header>
      <Body l={l} />
      {section !== "contact" && <Cta l={l} />}
    </div>
  );
}
