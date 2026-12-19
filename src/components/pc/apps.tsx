"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";
import type { Project } from "@/content/types";
import { PcIcon } from "./icons";
import s from "./xp.module.css";

/** Callbacks every app gets from the desktop shell. */
export type AppCtx = {
  navigate: (href: string) => void;
  openApp: (id: AppId) => void;
  close: () => void;
};

export type AppId =
  | "welcome"
  | "projects"
  | "about"
  | "experience"
  | "skills"
  | "contact"
  | "cmd"
  | "recycle";

const openResume = () => window.open(asset(profile.resumeUrl), "_blank", "noopener,noreferrer");

/* ------------------------------------------------------------------ */
/* Notepad                                                             */
/* ------------------------------------------------------------------ */

function Notepad({ text }: { text: string }) {
  return (
    <>
      <div className={s.menubar}>
        {["File", "Edit", "Format", "View", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <pre
        className={s.sunken}
        style={{
          flex: 1,
          margin: 0,
          padding: "6px 8px",
          overflow: "auto",
          whiteSpace: "pre-wrap",
          font: "13px/1.45 'Lucida Console', 'Courier New', monospace",
          userSelect: "text",
          WebkitUserSelect: "text",
          cursor: "text",
        }}
      >
        {text}
      </pre>
    </>
  );
}

const welcomeText = `Welcome to Haris OS (2010 edition)
==================================

Hi, I'm ${profile.name}. This is my old PC, and it still runs.

Double-click an icon on the desktop to open it:

  My Projects      case studies of systems I've shipped
  About Me.txt     who I am and how I work
  Experience.doc   where I've worked
  Skills           System Properties, a.k.a. my stack
  Contact Me       send me a message
  Command Prompt   for the curious (type "help")
  Résumé.pdf       the one-page version

Press Esc, or use Start > Log Off, to step back into the room.
`;

function aboutText() {
  const values = profile.values.map((v) => `* ${v.title}\n  ${v.body}`).join("\n\n");
  return `${profile.name}
${"=".repeat(profile.name.length)}

${profile.roles.join(" / ")}
${profile.location}
${profile.availability}

${profile.headline}

${profile.subhead}

HOW I WORK
----------
${values}

${profile.badge}
`;
}

/* ------------------------------------------------------------------ */
/* My Projects (Explorer)                                              */
/* ------------------------------------------------------------------ */

function ProjectsApp({ ctx }: { ctx: AppCtx }) {
  const [sel, setSel] = useState<Project | null>(null);
  const [hl, setHl] = useState<string | null>(null);

  return (
    <>
      <div className={s.menubar}>
        {["File", "Edit", "View", "Favorites", "Tools", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className={s.toolbar}>
        <button className={s.toolBtn} disabled={!sel} onClick={() => setSel(null)}>
          <Arrow dir="left" /> Back
        </button>
        <button className={s.toolBtn} disabled={!sel} onClick={() => setSel(null)}>
          <PcIcon name="folder" size={16} /> Up
        </button>
      </div>
      <div className={s.address}>
        Address
        <div>
          C:\Documents and Settings\{profile.shortName}\My Projects{sel ? `\\${sel.name}` : ""}
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <aside className={s.explorerSide}>
          <div className={s.sideBox}>
            <div className={s.sideHead}>Project Tasks</div>
            <div className={s.sideBody}>
              {sel && !sel.confidential && (
                <button className={s.sideLink} onClick={() => ctx.navigate(`/work/${sel.slug}`)}>
                  » Open full case study
                </button>
              )}
              <button className={s.sideLink} onClick={() => ctx.navigate("/work")}>
                » View all work
              </button>
              <button className={s.sideLink} onClick={openResume}>
                » Open my résumé
              </button>
            </div>
          </div>
          <div className={s.sideBox}>
            <div className={s.sideHead}>Details</div>
            <div className={s.sideBody}>
              {sel ? (
                <>
                  <b>{sel.name}</b>
                  <span>{sel.industry}</span>
                  <span>{sel.period}</span>
                  <span>{sel.status}</span>
                </>
              ) : (
                <>
                  <b>My Projects</b>
                  <span>{projects.length} items</span>
                </>
              )}
            </div>
          </div>
        </aside>

        <div className={s.sunken} style={{ flex: 1, overflow: "auto", border: 0 }}>
          {!sel ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(118px, 1fr))",
                gap: 6,
                padding: 12,
              }}
            >
              {projects.map((p) => (
                <button
                  key={p.slug}
                  className={s.icon}
                  style={{ width: "auto" }}
                  onClick={(e) => {
                    setHl(p.slug);
                    if (e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType === "touch") setSel(p);
                  }}
                  onDoubleClick={() => setSel(p)}
                  title={p.tagline}
                >
                  <PcIcon name="folder" size={40} />
                  <span
                    style={{
                      fontSize: 11.5,
                      lineHeight: 1.25,
                      textAlign: "center",
                      padding: "0 2px",
                      color: hl === p.slug ? "#fff" : "#000",
                      background: hl === p.slug ? "#316ac5" : "transparent",
                    }}
                  >
                    {p.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <ProjectDetail p={sel} ctx={ctx} />
          )}
        </div>
      </div>
      <StatusBar>
        {sel ? `${sel.stack.length} technologies` : `${projects.length} objects`}
      </StatusBar>
    </>
  );
}

function ProjectDetail({ p, ctx }: { p: Project; ctx: AppCtx }) {
  return (
    <div style={{ padding: "16px 20px", userSelect: "text", WebkitUserSelect: "text" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <PcIcon name="folder" size={40} />
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#0b3a8c" }}>{p.name}</div>
          <div style={{ color: "#555" }}>
            {p.industry} · {p.period} · {p.confidential ? "Under NDA" : p.status}
          </div>
        </div>
      </div>
      <p style={{ marginTop: 12, fontSize: 13, fontStyle: "italic" }}>{p.tagline}</p>
      <p style={{ marginTop: 8, lineHeight: 1.5 }}>{p.summary}</p>

      {p.metrics && p.metrics.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 14 }}>
          {p.metrics.map((m) => (
            <div key={m.label} style={{ border: "1px solid #c5d2e8", background: "#f3f7fd", padding: "6px 8px" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0b3a8c" }}>{m.value}</div>
              <div style={{ fontSize: 10.5, color: "#555" }}>{m.label}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 14, fontWeight: 700 }}>Role</div>
      <div>{p.role}</div>

      <div style={{ marginTop: 12, fontWeight: 700 }}>Built with</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 4 }}>
        {p.stack.slice(0, 18).map((t) => (
          <span key={t} style={{ border: "1px solid #b9c4d6", background: "#fff", padding: "1px 6px", fontSize: 11 }}>
            {t}
          </span>
        ))}
        {p.stack.length > 18 && <span style={{ fontSize: 11, color: "#555" }}>+{p.stack.length - 18} more</span>}
      </div>

      {p.links && p.links.length > 0 && (
        <>
          <div style={{ marginTop: 12, fontWeight: 700 }}>Links</div>
          <ul style={{ margin: "4px 0 0", paddingLeft: 18, listStyle: "square" }}>
            {p.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
        {!p.confidential && (
          <button className={s.button} onClick={() => ctx.navigate(`/work/${p.slug}`)}>
            Open full case study…
          </button>
        )}
        <button className={s.button} onClick={() => ctx.openApp("contact")}>
          Ask me about it
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Experience (WordPad)                                                */
/* ------------------------------------------------------------------ */

function ExperienceApp() {
  return (
    <>
      <div className={s.menubar}>
        {["File", "Edit", "View", "Insert", "Format", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: "auto", background: "#808080", padding: 14 }}>
        <div
          style={{
            background: "#fff",
            maxWidth: 620,
            margin: "0 auto",
            padding: "28px 36px",
            boxShadow: "2px 2px 0 #404040",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 12.5,
            lineHeight: 1.5,
            userSelect: "text",
            WebkitUserSelect: "text",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ color: "#444" }}>Work experience</div>
          <hr style={{ margin: "10px 0 14px", border: 0, borderTop: "2px solid #000" }} />
          {experience.map((c) => (
            <section key={c.company} style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ color: "#000" }}>
                    {c.company}
                  </a>
                ) : (
                  c.company
                )}
              </div>
              {c.roles.map((r) => (
                <div key={r.title + r.period} style={{ marginTop: 6 }}>
                  <div>
                    <b>{r.title}</b> <span style={{ color: "#555" }}>· {r.period}</span>
                  </div>
                  <ul style={{ margin: "4px 0 0", paddingLeft: 20 }}>
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <StatusBar>For Help, press F1</StatusBar>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Skills (System Properties)                                          */
/* ------------------------------------------------------------------ */

function SkillsApp({ ctx }: { ctx: AppCtx }) {
  const [tab, setTab] = useState(0);
  const group = profile.skills[tab];
  return (
    <>
      <div className={s.tabs}>
        {profile.skills.map((g, i) => (
          <button
            key={g.label}
            className={`${s.tab} ${i === tab ? s.tabActive : ""}`}
            onClick={() => setTab(i)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className={s.tabPanel}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <PcIcon name="computer" size={48} />
          <div>
            <div style={{ fontWeight: 700 }}>{group.label}</div>
            <div style={{ color: "#555", marginTop: 2 }}>Installed components: {group.items.length}</div>
          </div>
        </div>
        <div
          className={s.sunken}
          style={{ marginTop: 12, padding: 6, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 12px" }}
        >
          {group.items.map((it) => (
            <label key={it} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked readOnly style={{ accentColor: "#2e9e44" }} />
              {it}
            </label>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, padding: "0 8px 8px" }}>
        <button className={s.button} onClick={ctx.close}>
          OK
        </button>
        <button className={s.button} onClick={ctx.close}>
          Cancel
        </button>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact (mail client)                                               */
/* ------------------------------------------------------------------ */

function ContactApp({ ctx }: { ctx: AppCtx }) {
  const [subject, setSubject] = useState("Let's build something");
  const [body, setBody] = useState("Hi Haris,\n\n");
  const send = () => {
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const row = { display: "flex", alignItems: "center", gap: 8, padding: "3px 8px" } as const;
  return (
    <>
      <div className={s.toolbar}>
        <button className={s.toolBtn} onClick={send}>
          <PcIcon name="mail" size={18} /> <b>Send</b>
        </button>
        <button className={s.toolBtn} onClick={() => ctx.navigate("/contact")}>
          <PcIcon name="document" size={18} /> Contact form
        </button>
        <button className={s.toolBtn} onClick={openResume}>
          <PcIcon name="pdf" size={18} /> Résumé
        </button>
      </div>
      <div style={{ padding: "6px 0", borderBottom: "1px solid #d6d2c2" }}>
        <div style={row}>
          <span style={{ width: 56 }}>To:</span>
          <div className={s.sunken} style={{ flex: 1, padding: "2px 4px" }}>
            {profile.email}
          </div>
        </div>
        <div style={row}>
          <span style={{ width: 56 }}>Subject:</span>
          <input
            className={s.sunken}
            style={{ flex: 1, padding: "2px 4px", font: "inherit" }}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
      </div>
      <textarea
        className={s.sunken}
        style={{ flex: 1, margin: 6, padding: 6, resize: "none", font: "13px Arial, sans-serif", outline: 0 }}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: "4px 8px 8px", fontSize: 11.5 }}>
        <span style={{ color: "#555" }}>Also on:</span>
        {profile.socials
          .filter((x) => !x.url.startsWith("mailto:"))
          .map((x) => (
            <a key={x.label} href={x.url} target="_blank" rel="noopener noreferrer">
              {x.label}
            </a>
          ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Command Prompt                                                      */
/* ------------------------------------------------------------------ */

const PROMPT = `C:\\Documents and Settings\\${profile.shortName}>`;

function CmdApp({ ctx }: { ctx: AppCtx }) {
  const [lines, setLines] = useState<string[]>([
    "Haris OS [Version 5.1.2010]",
    `(C) Copyright ${profile.name}.`,
    "",
    'Type "help" for a list of commands.',
    "",
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const inp = useRef<HTMLInputElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const [name = "", ...args] = cmd.split(/\s+/);
    const out: string[] = [];
    switch (name.toLowerCase()) {
      case "":
        break;
      case "help":
        out.push(
          "  whoami        who is this?",
          "  projects      list my projects",
          "  open <n>      open project n's case study",
          "  skills        my stack",
          "  experience    where I've worked",
          "  contact       how to reach me",
          "  resume        open my résumé",
          "  cls           clear the screen",
          "  exit          close this window",
        );
        break;
      case "whoami":
        out.push(`${profile.name} — ${profile.roles.slice(1).join(", ")}`, profile.location, profile.availability);
        break;
      case "dir":
      case "ls":
      case "projects":
        out.push(" Directory of My Projects", "");
        projects.forEach((p, i) =>
          out.push(`  ${String(i + 1).padStart(2)}  <DIR>  ${p.name.padEnd(26)} ${p.industry}`),
        );
        out.push("", '  Type "open 1" to read a case study.');
        break;
      case "open":
      case "cd": {
        const q = (args[0] ?? "").toLowerCase();
        const n = Number(q);
        const p = Number.isInteger(n) && n > 0 ? projects[n - 1] : projects.find((x) => x.slug === q);
        if (!p) out.push("The system cannot find the path specified.");
        else if (p.confidential) out.push(`${p.name} is under NDA. Details on request; type "contact".`);
        else {
          out.push(`Opening ${p.name}...`);
          setTimeout(() => ctx.navigate(`/work/${p.slug}`), 500);
        }
        break;
      }
      case "skills":
        profile.skills.forEach((g) => out.push(`  ${g.label.padEnd(15)} ${g.items.join(", ")}`));
        break;
      case "experience":
        experience.forEach((c) => c.roles.forEach((r) => out.push(`  ${r.period.padEnd(20)} ${r.title} @ ${c.company}`)));
        break;
      case "contact":
        out.push(`  email     ${profile.email}`);
        profile.socials
          .filter((x) => !x.url.startsWith("mailto:"))
          .forEach((x) => out.push(`  ${x.label.toLowerCase().padEnd(9)} ${x.url}`));
        break;
      case "resume":
        openResume();
        out.push("Opening résumé...");
        break;
      case "ver":
        out.push("", "Haris OS [Version 5.1.2010]");
        break;
      case "date":
        out.push(`The current date is: ${new Date().toDateString()}`);
        break;
      case "echo":
        out.push(args.join(" "));
        break;
      case "sudo":
        out.push("Nice try. This is 2010; we have Administrator here.");
        break;
      case "cls":
      case "clear":
        setLines([]);
        return;
      case "exit":
        ctx.close();
        return;
      default:
        out.push(`'${name}' is not recognized as an internal or external command,`, "operable program or batch file.");
    }
    setLines((l) => [...l, PROMPT + raw, ...out, ""]);
  };

  return (
    <div ref={box} className={s.cmd} onClick={() => inp.current?.focus()}>
      {lines.map((l, i) => (
        <div key={i}>{l || " "}</div>
      ))}
      <div style={{ display: "flex" }}>
        <span>{PROMPT}</span>
        <input
          ref={inp}
          className={s.cmdInput}
          value={input}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          aria-label="Command"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") {
              run(input);
              if (input.trim()) setHistory((h) => [input, ...h]);
              setHIdx(-1);
              setInput("");
            } else if (e.key === "ArrowUp" && history.length) {
              const i = Math.min(hIdx + 1, history.length - 1);
              setHIdx(i);
              setInput(history[i]);
              e.preventDefault();
            } else if (e.key === "ArrowDown") {
              const i = Math.max(hIdx - 1, -1);
              setHIdx(i);
              setInput(i === -1 ? "" : history[i]);
              e.preventDefault();
            }
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recycle Bin                                                         */
/* ------------------------------------------------------------------ */

const binItems = [
  ["spaghetti_jquery_v2_FINAL.js", "Script file", "2009"],
  ["TODO_later.txt", "Text document", "2008"],
  ["works_on_my_machine.exe", "Application", "2010"],
  ["deploy_on_friday.bat", "Batch file", "2010"],
  ["node_modules (old)", "File folder", "∞"],
];

function RecycleApp() {
  return (
    <>
      <div className={s.address}>
        Address<div>Recycle Bin</div>
      </div>
      <div className={s.sunken} style={{ flex: 1, overflow: "auto", border: 0 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
          <thead>
            <tr style={{ background: "#ebeadb", textAlign: "left" }}>
              {["Name", "Type", "Date deleted"].map((h) => (
                <th key={h} style={{ fontWeight: 400, padding: "3px 8px", borderRight: "1px solid #d0cfbf" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {binItems.map(([n, t, d]) => (
              <tr key={n}>
                <td style={{ padding: "3px 8px", display: "flex", gap: 6, alignItems: "center" }}>
                  <PcIcon name="document" size={16} /> {n}
                </td>
                <td style={{ padding: "3px 8px" }}>{t}</td>
                <td style={{ padding: "3px 8px" }}>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <StatusBar>{binItems.length} objects. Habits I deleted along the way.</StatusBar>
    </>
  );
}

/* ------------------------------------------------------------------ */

function StatusBar({ children }: { children: ReactNode }) {
  return (
    <div style={{ flex: "none", padding: "2px 8px", borderTop: "1px solid #d6d2c2", fontSize: 11, color: "#333" }}>
      {children}
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <circle cx="9" cy="9" r="8" fill="#3ba13b" stroke="#1d6d1d" />
      <path
        d={dir === "left" ? "M10.5 5 6.5 9l4 4" : "M7.5 5l4 4-4 4"}
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export type AppDef = {
  title: string;
  icon: import("./icons").PcIconName;
  w: number;
  h: number;
  render: (ctx: AppCtx) => ReactNode;
};

export const APPS: Record<AppId, AppDef> = {
  welcome: { title: "Welcome.txt - Notepad", icon: "notepad", w: 540, h: 400, render: () => <Notepad text={welcomeText} /> },
  projects: { title: "My Projects", icon: "folder", w: 760, h: 540, render: (c) => <ProjectsApp ctx={c} /> },
  about: { title: "About Me.txt - Notepad", icon: "notepad", w: 600, h: 500, render: () => <Notepad text={aboutText()} /> },
  experience: { title: "Experience.doc - WordPad", icon: "document", w: 720, h: 560, render: () => <ExperienceApp /> },
  skills: { title: "System Properties", icon: "gear", w: 520, h: 440, render: (c) => <SkillsApp ctx={c} /> },
  contact: { title: "New Message", icon: "mail", w: 560, h: 440, render: (c) => <ContactApp ctx={c} /> },
  cmd: { title: "Command Prompt", icon: "cmd", w: 640, h: 400, render: (c) => <CmdApp ctx={c} /> },
  recycle: { title: "Recycle Bin", icon: "recycle", w: 520, h: 320, render: () => <RecycleApp /> },
};
