"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";
import { playClick, playShutdown, playStartup } from "@/lib/pcSound";
import { APPS, type AppCtx, type AppId } from "./apps";
import { PcIcon, type PcIconName } from "./icons";
import s from "./xp.module.css";

/** Power state of the PC, owned by the room. */
export type Power = "standby" | "booting" | "on" | "shutting" | "off";

export const SCREEN_W = 1024;
export const SCREEN_H = 768;
const TASKBAR_H = 32;

type Win = { id: AppId; x: number; y: number; z: number; min: boolean; max: boolean };

type Props = {
  power: Power;
  /** True once the camera has zoomed in and the screen should take input. */
  interactive: boolean;
  reduceMotion: boolean;
  onBooted: () => void;
  onPoweredOff: () => void;
  onShutdownRequest: () => void;
  onLogOff: () => void;
  onNavigate: (href: string) => void;
};

const desktopIcons: { id: AppId | "resume"; label: string; icon: PcIconName }[] = [
  { id: "projects", label: "My Projects", icon: "folder" },
  { id: "about", label: "About Me.txt", icon: "notepad" },
  { id: "experience", label: "Experience.doc", icon: "document" },
  { id: "skills", label: "Skills", icon: "gear" },
  { id: "contact", label: "Contact Me", icon: "mail" },
  { id: "cmd", label: "Command Prompt", icon: "cmd" },
  { id: "resume", label: "Résumé.pdf", icon: "pdf" },
  { id: "recycle", label: "Recycle Bin", icon: "recycle" },
];

const openResume = () => window.open(asset(profile.resumeUrl), "_blank", "noopener,noreferrer");

/**
 * "Haris OS": the desktop shown on the monitor in the 3D room.
 * Fixed 1024×768 DOM, so it can be CSS-3D mapped onto the screen mesh.
 */
export function Desktop(props: Props) {
  const { power, interactive, reduceMotion, onBooted, onPoweredOff } = props;
  const [bootPhase, setBootPhase] = useState<"logo" | "welcome">("logo");
  const [wins, setWins] = useState<Win[]>([]);
  const [startOpen, setStartOpen] = useState(false);
  const [selIcon, setSelIcon] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const zTop = useRef(10);
  const opened = useRef(0);

  /* ---- boot / shutdown sequencing ---- */
  useEffect(() => {
    if (power !== "booting") return;
    const fast = reduceMotion ? 0.25 : 1;
    const t1 = setTimeout(() => setBootPhase("welcome"), 2200 * fast);
    const t2 = setTimeout(() => {
      playStartup();
      setWins((w) => (w.length ? w : [{ id: "welcome", x: 300, y: 120, z: ++zTop.current, min: false, max: false }]));
      setBootPhase("logo");
      onBooted();
    }, 3300 * fast);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [power, reduceMotion, onBooted]);

  useEffect(() => {
    if (power !== "shutting") return;
    playShutdown();
    const t = setTimeout(() => {
      setWins([]);
      setStartOpen(false);
      onPoweredOff();
    }, reduceMotion ? 300 : 1600);
    return () => clearTimeout(t);
  }, [power, reduceMotion, onPoweredOff]);

  /* ---- window manager ---- */
  const focus = useCallback((id: AppId) => {
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: ++zTop.current, min: false } : w)));
  }, []);

  const open = useCallback((id: AppId) => {
    playClick();
    setStartOpen(false);
    setWins((ws) => {
      if (ws.some((w) => w.id === id)) {
        return ws.map((w) => (w.id === id ? { ...w, z: ++zTop.current, min: false } : w));
      }
      const def = APPS[id];
      const n = opened.current++ % 6;
      const x = Math.min(SCREEN_W - def.w - 10, 120 + n * 28);
      const y = Math.min(SCREEN_H - TASKBAR_H - def.h - 6, 30 + n * 26);
      return [...ws, { id, x: Math.max(0, x), y: Math.max(0, y), z: ++zTop.current, min: false, max: false }];
    });
  }, []);

  const close = useCallback((id: AppId) => setWins((ws) => ws.filter((w) => w.id !== id)), []);
  const patch = useCallback(
    (id: AppId, p: Partial<Win>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w))),
    [],
  );

  const visible = wins.filter((w) => !w.min);
  const activeId = visible.length ? visible.reduce((a, b) => (a.z > b.z ? a : b)).id : null;

  const launch = (id: AppId | "resume") => (id === "resume" ? openResume() : open(id));

  /* ---- clock ---- */
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(t);
  }, []);

  /* ---- render by power state ---- */
  let content: ReactNode;
  if (power === "off") {
    content = <div className={s.boot} />;
  } else if (power === "standby") {
    content = <Screensaver />;
  } else if (power === "booting") {
    content = bootPhase === "logo" ? <BootScreen /> : <div className={s.welcome}>welcome</div>;
  } else if (power === "shutting") {
    content = <div className={s.welcome} style={{ fontSize: 22 }}>Saving your settings…</div>;
  } else {
    content = (
      <>
        <div
          className={s.wallpaper}
          onPointerDown={() => {
            setStartOpen(false);
            setSelIcon(null);
          }}
        />

        <div className={s.icons}>
          {desktopIcons.map((ic) => (
            <button
              key={ic.id}
              className={`${s.icon} ${selIcon === ic.id ? s.iconSelected : ""}`}
              onClick={(e) => {
                setSelIcon(ic.id);
                // single tap on touch / keyboard activation opens; mouse needs a double-click
                const pt = (e.nativeEvent as PointerEvent).pointerType;
                if (e.detail === 0 || pt === "touch" || pt === "pen") launch(ic.id);
              }}
              onDoubleClick={() => launch(ic.id)}
            >
              <PcIcon name={ic.icon} size={40} />
              <span className={s.iconLabel}>{ic.label}</span>
            </button>
          ))}
        </div>

        {wins.map((w) => {
          const def = APPS[w.id];
          const ctx: AppCtx = {
            navigate: props.onNavigate,
            openApp: open,
            close: () => close(w.id),
          };
          return (
            <Window
              key={w.id}
              win={w}
              title={def.title}
              icon={def.icon}
              w={def.w}
              h={def.h}
              active={w.id === activeId}
              rootRef={rootRef}
              onFocus={() => focus(w.id)}
              onClose={() => close(w.id)}
              onMinimize={() => patch(w.id, { min: true })}
              onToggleMax={() => patch(w.id, { max: !w.max })}
              onMove={(x, y) => patch(w.id, { x, y })}
            >
              {def.render(ctx)}
            </Window>
          );
        })}

        {startOpen && (
          <StartMenu
            onOpen={(id) => launch(id)}
            onLogOff={() => {
              setStartOpen(false);
              props.onLogOff();
            }}
            onShutdown={() => {
              setStartOpen(false);
              props.onShutdownRequest();
            }}
          />
        )}

        <div className={s.taskbar}>
          <button
            className={`${s.start} ${startOpen ? s.startOpen : ""}`}
            onClick={() => {
              playClick();
              setStartOpen((v) => !v);
            }}
          >
            <Logo size={20} /> start
          </button>
          <div className={s.tasks}>
            {wins.map((w) => (
              <button
                key={w.id}
                className={`${s.taskBtn} ${w.id === activeId ? s.taskBtnActive : ""}`}
                onClick={() => (w.id === activeId ? patch(w.id, { min: true }) : focus(w.id))}
              >
                <PcIcon name={APPS[w.id].icon} size={16} />
                <span>{APPS[w.id].title}</span>
              </button>
            ))}
          </div>
          <div className={s.tray}>
            <TrayIcon />
            <span>{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      ref={rootRef}
      className={s.screen}
      style={{ pointerEvents: interactive ? "auto" : "none" }}
      aria-hidden={!interactive}
    >
      {content}
      <div className={s.glare} />
      <div className={s.crt} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

type WindowProps = {
  win: Win;
  title: string;
  icon: PcIconName;
  w: number;
  h: number;
  active: boolean;
  rootRef: React.RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
};

function Window({ win, title, icon, w, h, active, rootRef, onFocus, onClose, onMinimize, onToggleMax, onMove, children }: WindowProps) {
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; k: number } | null>(null);

  const box = win.max
    ? { left: 0, top: 0, width: SCREEN_W, height: SCREEN_H - TASKBAR_H, borderRadius: 0 }
    : { left: win.x, top: win.y, width: w, height: h };

  return (
    <div
      className={`${s.window} ${active ? "" : s.windowInactive}`}
      style={{ ...box, zIndex: win.z, display: win.min ? "none" : "flex" }}
      onPointerDown={onFocus}
      role="dialog"
      aria-label={title}
    >
      <div
        className={s.titlebar}
        onDoubleClick={onToggleMax}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button") || win.max) return;
          // the screen is CSS-3D scaled: convert screen px → desktop px
          const root = rootRef.current;
          const k = root ? root.getBoundingClientRect().width / SCREEN_W || 1 : 1;
          drag.current = { sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y, k };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const x = d.ox + (e.clientX - d.sx) / d.k;
          const y = d.oy + (e.clientY - d.sy) / d.k;
          onMove(
            Math.round(Math.min(SCREEN_W - 80, Math.max(80 - w, x))),
            Math.round(Math.min(SCREEN_H - TASKBAR_H - 30, Math.max(0, y))),
          );
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <PcIcon name={icon} size={16} />
        <span className={s.title}>{title}</span>
        <button className={s.tbBtn} onClick={onMinimize} aria-label="Minimize">
          <svg width="9" height="9" viewBox="0 0 9 9"><path d="M1 7.5h5" stroke="#fff" strokeWidth="2" /></svg>
        </button>
        <button className={s.tbBtn} onClick={onToggleMax} aria-label="Maximize">
          <svg width="9" height="9" viewBox="0 0 9 9"><rect x="1" y="1" width="7" height="7" fill="none" stroke="#fff" strokeWidth="1.5" /><path d="M1 1.8h7" stroke="#fff" strokeWidth="2" /></svg>
        </button>
        <button className={`${s.tbBtn} ${s.tbClose}`} onClick={onClose} aria-label="Close">
          <svg width="9" height="9" viewBox="0 0 9 9"><path d="M1 1l7 7M8 1 1 8" stroke="#fff" strokeWidth="1.8" /></svg>
        </button>
      </div>
      <div className={s.windowBody}>{children}</div>
    </div>
  );
}

function StartMenu({
  onOpen,
  onLogOff,
  onShutdown,
}: {
  onOpen: (id: AppId | "resume") => void;
  onLogOff: () => void;
  onShutdown: () => void;
}) {
  const left: { id: AppId | "resume"; label: string; sub?: string; icon: PcIconName }[] = [
    { id: "projects", label: "My Projects", sub: "Case studies", icon: "folder" },
    { id: "contact", label: "Contact Me", sub: "Send a message", icon: "mail" },
  ];
  const more: { id: AppId | "resume"; label: string; icon: PcIconName }[] = [
    { id: "about", label: "About Me", icon: "notepad" },
    { id: "experience", label: "Experience", icon: "document" },
    { id: "cmd", label: "Command Prompt", icon: "cmd" },
    { id: "welcome", label: "Welcome.txt", icon: "notepad" },
  ];
  return (
    <div className={s.startMenu}>
      <div className={s.smHeader}>
        <span className={s.avatar}>{profile.initials}</span>
        {profile.name}
      </div>
      <div className={s.smBody}>
        <div className={s.smLeft}>
          {left.map((i) => (
            <button key={i.id} className={s.smItem} onClick={() => onOpen(i.id)}>
              <PcIcon name={i.icon} size={30} />
              <span>
                <span className={s.smItemStrong}>{i.label}</span>
                <br />
                <span style={{ color: "#666" }}>{i.sub}</span>
              </span>
            </button>
          ))}
          <div className={s.smSep} />
          {more.map((i) => (
            <button key={i.id} className={s.smItem} onClick={() => onOpen(i.id)}>
              <PcIcon name={i.icon} size={24} />
              {i.label}
            </button>
          ))}
        </div>
        <div className={s.smRight}>
          <button className={s.smItem} onClick={() => onOpen("resume")}>
            <PcIcon name="pdf" size={22} /> My Résumé
          </button>
          <button className={s.smItem} onClick={() => onOpen("skills")}>
            <PcIcon name="gear" size={22} /> My Skills
          </button>
          <button className={s.smItem} onClick={() => onOpen("recycle")}>
            <PcIcon name="recycle" size={22} /> Recycle Bin
          </button>
          <div className={s.smSep} />
          {profile.socials
            .filter((x) => !x.url.startsWith("mailto:"))
            .map((x) => (
              <a key={x.label} className={s.smItem} href={x.url} target="_blank" rel="noopener noreferrer">
                <PcIcon name="globe" size={22} /> {x.label}
              </a>
            ))}
        </div>
      </div>
      <div className={s.smFooter}>
        <button onClick={onLogOff}>
          <PcIcon name="logoff" size={22} /> Log Off
        </button>
        <button onClick={onShutdown}>
          <PcIcon name="power" size={22} /> Turn Off Computer
        </button>
      </div>
    </div>
  );
}

/** The site's voxel mark, as a 4-block isometric cluster. */
function Logo({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <g stroke="#04110b" strokeWidth=".6" strokeLinejoin="round">
        <path d="M16 3 27 9 16 15 5 9z" fill="#8ff08f" />
        <path d="M5 9l11 6v13L5 22z" fill="#3fb24a" />
        <path d="M27 9 16 15v13l11-6z" fill="#2a8a35" />
        <path d="M16 15l5.5-3v6.5L16 21.5z" fill="#58e0e6" opacity=".9" />
        <path d="M10.5 12 16 15v6.5L10.5 18.5z" fill="#ffc83a" opacity=".9" />
      </g>
    </svg>
  );
}

function BootScreen() {
  return (
    <div className={s.boot}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Logo size={84} />
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontSize: 16, letterSpacing: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 54, fontWeight: 700, fontStyle: "italic" }}>
            Haris<span style={{ color: "#ff7a1a", fontSize: 30, verticalAlign: "super" }}>OS</span>
          </div>
          <div style={{ fontSize: 14, textAlign: "right", fontStyle: "italic" }}>2010 Edition</div>
        </div>
      </div>
      <div className={s.bootBar}>
        <div className={s.bootBlocks}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 28, left: 32, fontSize: 11, color: "#aaa" }}>
        Copyright © {profile.name}
      </div>
    </div>
  );
}

function Screensaver() {
  return (
    <div className={s.saver}>
      <div className={s.saverX}>
        <div className={s.saverY}>
          <div className={s.saverHue} style={{ display: "flex", alignItems: "center", gap: 10, color: "#6cdf6c" }}>
            <Logo size={64} />
            <span style={{ font: "italic 700 30px Tahoma, sans-serif" }}>HarisOS</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <path d="M2 6h3l4-3v10l-4-3H2z" fill="#fff" />
      <path d="M11 5.5c1 1.2 1 3.8 0 5M12.8 4c1.8 2 1.8 6 0 8" stroke="#fff" fill="none" strokeWidth="1.2" />
    </svg>
  );
}
