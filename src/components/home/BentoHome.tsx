"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import s from "./BentoHome.module.css";

import { RESUME, RESUME_NAME } from "@/content/profile";
const EMAIL = "roque09215@gmail.com";
const SKINS = ["light", "dark", "matrix", "synth", "paper"] as const;
type Skin = (typeof SKINS)[number];

type ProjectKey = "forzive" | "bevorah" | "playflow" | "gocaba" | "pilot";
const PROJECTS: { key: ProjectKey; name: string; url?: string; host: string; caseSlug?: string; grad: string; img?: string }[] = [
  { key: "forzive", name: "Forzive", url: "https://forzive.com", host: "forzive.com", caseSlug: "forzive", grad: s.g1, img: "/projects/forzive.jpg" },
  { key: "bevorah", name: "Bevorah", url: "https://bevorah.com", host: "bevorah.com", grad: s.g2, img: "/projects/bevorah.jpg" },
  { key: "playflow", name: "Playflow", url: "https://playflow-games.com", host: "playflow-games.com", caseSlug: "playflow", grad: s.g3, img: "/projects/playflow.jpg" },
  { key: "gocaba", name: "Gocaba", url: "https://gocaba.app", host: "gocaba.app", grad: s.g5, img: "/projects/gocaba.jpg" },
  { key: "pilot", name: "Pilot", host: "pilot", grad: s.g4, img: "/projects/pilot.jpg" },
];
const STACK = ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Stripe", "Claude API"];
const CHIPS = ["help", "projects", "open gocaba", "theme matrix", "theme synth", "lang", "sudo hire armando"];

type Line = { id: number; html: string };
const esc = (v: string) => v.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string);
const fill = (v: string, vars: Record<string, string>) => v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

function Shot({ p, big }: { p: (typeof PROJECTS)[number]; big?: boolean }) {
  const cls = `${s.shot} ${big ? s.shotBig : ""} ${p.grad}`;
  if (!p.img) return <div className={cls}>{p.host}</div>;
  return (
    <div className={`${cls} ${s.hasImg}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.img} alt={`${p.name} — ${p.host}`} loading="lazy" decoding="async" />
    </div>
  );
}

export default function BentoHome() {
  const t = useTranslations("Bento");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  // Terminal copy contains "<…|…>" which ICU would read as tags, so it is read raw.
  const term = (k: string) => t.raw(`term.${k}`) as string;

  const [skin, setSkin] = useState<Skin>("paper");
  const [lines, setLines] = useState<Line[]>([]);
  const [hl, setHl] = useState<string | null>(null);
  const [openKey, setOpenKey] = useState<ProjectKey | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const outRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dlgRef = useRef<HTMLDialogElement>(null);
  const hist = useRef<string[]>([]);
  const histIdx = useRef(0);
  const lineId = useRef(0);

  useEffect(() => {
    // The layout's inline script already put the saved skin on <html>; mirror it for the buttons.
    const current = document.documentElement.dataset.skin;
    if (current && (SKINS as readonly string[]).includes(current)) setSkin(current as Skin);
  }, []);

  useEffect(() => {
    setLines([{ id: lineId.current++, html: `<span class="${s.y}">${esc(term("welcome"))}</span>\n${esc(term("hint"))}` }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  useEffect(() => {
    outRef.current?.scrollTo({ top: outRef.current.scrollHeight });
  }, [lines]);

  useEffect(() => {
    const d = dlgRef.current;
    if (!d) return;
    if (openKey && !d.open) d.showModal();
    if (!openKey && d.open) d.close();
  }, [openKey]);

  const print = useCallback((html: string) => setLines((l) => [...l, { id: lineId.current++, html }]), []);
  const say = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 2200);
  }, []);
  const applySkin = (v: Skin) => {
    setSkin(v);
    document.documentElement.dataset.skin = v;
    try { localStorage.setItem("skin", v); } catch {}
  };
  const flash = (k: string) => {
    setHl(k);
    document.getElementById(`tile-${k}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    window.setTimeout(() => setHl(null), 2200);
  };
  const downloadResume = () => {
    const a = document.createElement("a");
    const l = locale === "es" ? "es" : "en";
    a.href = RESUME[l];
    a.download = RESUME_NAME[l];
    a.click();
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!cmd) return;
    print(`<span class="${s.p}">~$</span> ${esc(cmd)}`);
    const [a, b] = cmd.split(" ");
    if (cmd === "clear") return setLines([]);
    if (a === "theme") {
      if ((SKINS as readonly string[]).includes(b)) { applySkin(b as Skin); print(esc(fill(term("themeSet"), { name: b }))); }
      else print(`<span class="${s.e}">${esc(term("themeUnknown"))}</span>`);
      return;
    }
    if (a === "open") {
      const p = PROJECTS.find((x) => x.key === b);
      if (!p) return print(`<span class="${s.e}">${esc(term("noProject"))}</span>`);
      print(esc(fill(term("opening"), { name: p.name })));
      flash(p.key);
      window.setTimeout(() => setOpenKey(p.key), 450);
      return;
    }
    if (cmd === "resume") { print(esc(term("resume"))); downloadResume(); return; }
    if (cmd === "lang") {
      print(esc(term("lang")));
      router.replace(pathname, { locale: locale === "es" ? "en" : "es" });
      return;
    }
    if (cmd === "sudo hire armando") {
      print(`<span class="${s.y}">${esc(term("sudoHire"))}</span>`);
      flash("contact");
      say(term("toastHire"));
      window.setTimeout(() => { window.location.href = `mailto:${EMAIL}`; }, 900);
      return;
    }
    if (a === "sudo") return print(`<span class="${s.e}">${esc(term("sudo"))}</span>`);
    if (cmd === "exit") return print(esc(term("exit")));
    if (["help", "whoami", "projects", "stack", "contact"].includes(cmd)) return print(esc(term(cmd)));
    print(`<span class="${s.e}">${esc(fill(term("notFound"), { cmd }))}</span>`);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = inputRef.current;
    if (!el) return;
    if (el.value.trim()) { hist.current.push(el.value); histIdx.current = hist.current.length; }
    run(el.value);
    el.value = "";
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    const h = hist.current;
    if (e.key === "ArrowUp" && h.length) { histIdx.current = Math.max(0, histIdx.current - 1); el.value = h[histIdx.current]; e.preventDefault(); }
    else if (e.key === "ArrowDown" && h.length) { histIdx.current = Math.min(h.length, histIdx.current + 1); el.value = h[histIdx.current] ?? ""; e.preventDefault(); }
    else if (e.key === "Tab" && el.value) {
      const opts = ["help", "whoami", "projects", "stack", "resume", "contact", "lang", "clear", ...PROJECTS.map((p) => `open ${p.key}`), ...SKINS.map((x) => `theme ${x}`)];
      const m = opts.filter((o) => o.startsWith(el.value.toLowerCase()));
      if (m.length === 1) { el.value = m[0]; e.preventDefault(); }
      else if (m.length > 1) { print(`<span class="${s.m}">${m.join("   ")}</span>`); e.preventDefault(); }
    }
  };

  const open = openKey ? PROJECTS.find((p) => p.key === openKey) : null;
  const tileCls = (k: string, extra = "") => `${s.tile} ${extra} ${hl === k ? s.hl : ""}`;

  return (
    <div className={s.root}>
      <div className={s.wrap}>
        <div className={s.skinbar} role="group" aria-label={t("themeLabel")}>
          {SKINS.map((v) => (
            <button key={v} type="button" className={s.skinBtn} aria-pressed={skin === v} onClick={() => applySkin(v)}>{v}</button>
          ))}
        </div>

        <main className={s.bento}>
          <section id="about" className={`${s.tile} ${s.hero}`}>
            <span className={s.label}>{t("role")}</span>
            <h1>{t("title")}</h1>
            <p>{t("lede")}</p>
          </section>

          <section className={`${s.tile} ${s.term}`} aria-label={t("terminalLabel")}>
            <div className={s.tbar}><i /><i /><i /><span>armando@aroqueb: ~</span></div>
            <div ref={outRef} className={s.out} aria-live="polite">
              {lines.map((l) => <div key={l.id} dangerouslySetInnerHTML={{ __html: l.html }} />)}
            </div>
            <form onSubmit={onSubmit} className={s.form}>
              <span className={s.p}>~$</span>
              <input ref={inputRef} onKeyDown={onKey} aria-label={t("terminalLabel")} placeholder={t("prompt")} autoComplete="off" autoCapitalize="off" spellCheck={false} />
            </form>
            <div className={s.chips}>
              {CHIPS.map((c) => <button key={c} type="button" className={s.chip} onClick={() => run(c)}>{c}</button>)}
            </div>
          </section>

          <div id="work" className={s.projects}>
            {PROJECTS.map((p) => (
              <button key={p.key} id={`tile-${p.key}`} type="button" className={tileCls(p.key, s.project)} onClick={() => setOpenKey(p.key)}>
                <span className={s.arrow} aria-hidden>↗</span>
                <Shot p={p} />
                <span className={s.label}>{t(`projects.${p.key}.meta`)}</span>
                <h3>{p.name}</h3>
                <span className={s.label}>{t(`projects.${p.key}.blurb`)}</span>
              </button>
            ))}
          </div>

          <section className={s.tile}><span className={s.num}>13+</span><span className={s.label}>{t("years")}</span></section>
          <section className={s.tile}><span className={s.avail}><span className={s.dot} />{t("open")}</span><span className={s.label}>{t("overlap")}</span></section>
          <section id="skills" className={`${s.tile} ${s.wide}`}>
            <span className={s.label}>{t("stack")}</span>
            <div className={s.stack}>{STACK.map((x) => <span key={x} className={s.pill}>{x}</span>)}</div>
          </section>
          <section id="experience" className={`${s.tile} ${s.wide}`}>
            <span className={s.label}>{t("previously")}</span>
            <h3>Qualpay · Condoit · AnswersNow · InnovateTech</h3>
            <span className={s.label}>{t("previouslyNote")}</span>
          </section>
          <a id="contact" className={tileCls("contact", `${s.wide} ${s.cta}`)} href={`mailto:${EMAIL}`}>
            <span className={s.arrow} aria-hidden>→</span>
            <span className={s.label}>{t("ctaLabel")}</span>
            <h3>{t("cta")}</h3>
          </a>
        </main>
        <p className={s.tip}>{t("tip")}</p>
      </div>

      <dialog ref={dlgRef} className={s.dialog} onClose={() => setOpenKey(null)} onClick={(e) => { if (e.target === dlgRef.current) setOpenKey(null); }}>
        {open && (
          <div className={s.dlg}>
            <Shot p={open} big />
            <h2>{open.name}</h2>
            <span className={s.label}>{t(`projects.${open.key}.sub`)}</span>
            <ul>{(t.raw(`projects.${open.key}.points`) as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
            <div className={s.row}>
              {open.caseSlug && <Link className={`${s.btn} ${s.primary}`} href={`/work/${open.caseSlug}`}>{t("caseStudy")}</Link>}
              {open.url && <a className={s.btn} href={open.url} target="_blank" rel="noopener noreferrer">{t("visit", { name: open.name })} ↗</a>}
              <button type="button" className={s.btn} onClick={() => setOpenKey(null)}>{t("close")}</button>
            </div>
          </div>
        )}
      </dialog>
      <div className={`${s.toast} ${toast ? s.show : ""}`} role="status">{toast}</div>
    </div>
  );
}
