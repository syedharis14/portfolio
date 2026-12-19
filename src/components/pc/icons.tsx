/**
 * Original XP-flavoured desktop icons, drawn as small inline SVGs
 * (glossy gradients and soft outlines; no third-party icon art).
 */
import type { ReactElement } from "react";

export type PcIconName =
  | "folder"
  | "notepad"
  | "document"
  | "gear"
  | "mail"
  | "cmd"
  | "recycle"
  | "pdf"
  | "globe"
  | "user"
  | "power"
  | "logoff"
  | "computer";

type P = { size?: number };

const defs = (id: string, a: string, b: string) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  </defs>
);

const icons: Record<PcIconName, (p: P) => ReactElement> = {
  folder: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pf", "#ffe28a", "#e8b23a")}
      <path d="M2 8h10l3 3h15v16H2z" fill="#d9a12c" />
      <path d="M2 12h28v15H2z" fill="url(#pf)" stroke="#b9851d" strokeWidth=".8" />
      <path d="M3 13h26" stroke="#fff6cf" strokeWidth="1" opacity=".8" />
    </svg>
  ),
  notepad: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pn", "#ffffff", "#dfe8f5")}
      <rect x="6" y="4" width="20" height="25" rx="1" fill="url(#pn)" stroke="#6b84a8" />
      <rect x="6" y="4" width="20" height="4" fill="#4a90d9" />
      {[12, 16, 20, 24].map((y) => (
        <path key={y} d={`M9 ${y}h14`} stroke="#9aaecb" strokeWidth="1" />
      ))}
    </svg>
  ),
  document: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pd", "#ffffff", "#e7edf6")}
      <path d="M7 3h13l6 6v20H7z" fill="url(#pd)" stroke="#7a8fb0" />
      <path d="M20 3v6h6" fill="#cfd9e8" stroke="#7a8fb0" />
      <rect x="10" y="13" width="5" height="5" fill="#3d7bd9" />
      {[13, 16, 21, 24].map((y) => (
        <path key={y} d={`M${y < 20 ? 17 : 10} ${y}h${y < 20 ? 6 : 13}`} stroke="#9aaecb" />
      ))}
    </svg>
  ),
  gear: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pg", "#e8eef7", "#8ea3c2")}
      <path
        d="M14 3h4l.8 3.4 2.6 1.1 3-1.8 2.8 2.8-1.8 3 1.1 2.6L30 14v4l-3.4.8-1.1 2.6 1.8 3-2.8 2.8-3-1.8-2.6 1.1L18 30h-4l-.8-3.4-2.6-1.1-3 1.8-2.8-2.8 1.8-3-1.1-2.6L2 18v-4l3.4-.8 1.1-2.6-1.8-3 2.8-2.8 3 1.8 2.6-1.1z"
        fill="url(#pg)"
        stroke="#5a6f8f"
      />
      <circle cx="16" cy="16" r="4.5" fill="#3a7bd5" stroke="#244f8f" />
    </svg>
  ),
  mail: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pm", "#fffdf2", "#e9dfb8")}
      <rect x="3" y="8" width="26" height="17" rx="1.5" fill="url(#pm)" stroke="#9a8a52" />
      <path d="M3.5 9 16 18l12.5-9" fill="none" stroke="#9a8a52" strokeWidth="1.2" />
      <circle cx="25" cy="23" r="5" fill="#2e9e44" stroke="#1d6d2e" />
      <path d="M22.5 23h5M25 20.5v5" stroke="#fff" strokeWidth="1.6" />
    </svg>
  ),
  cmd: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect x="3" y="5" width="26" height="22" rx="1.5" fill="#0c0c0c" stroke="#5c6d86" />
      <rect x="3" y="5" width="26" height="4" fill="#2f63c9" />
      <path d="M7 14l4 3-4 3" fill="none" stroke="#d6d6d6" strokeWidth="1.6" />
      <path d="M13 21h7" stroke="#d6d6d6" strokeWidth="1.6" />
    </svg>
  ),
  recycle: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pr", "#e9f3ff", "#a9c1df")}
      <path d="M8 9h16l-2 19H10z" fill="url(#pr)" stroke="#5f7ea6" />
      <rect x="6" y="6" width="20" height="3.5" rx="1" fill="#c7d8ee" stroke="#5f7ea6" />
      <path d="M13 13v11M16 13v11M19 13v11" stroke="#7d9cc4" />
    </svg>
  ),
  pdf: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#8a8a8a" />
      <path d="M20 3v6h6" fill="#e3e3e3" stroke="#8a8a8a" />
      <rect x="4" y="15" width="18" height="9" rx="1" fill="#d32f2f" />
      <text x="13" y="22" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" fontFamily="Tahoma, Verdana, sans-serif">
        PDF
      </text>
    </svg>
  ),
  globe: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pw", "#7cc4ff", "#1b62c4")}
      <circle cx="16" cy="16" r="12" fill="url(#pw)" stroke="#164c96" />
      <path d="M9 10c3 1 4 4 3 6s1 4 3 5M19 6c-1 3 2 4 4 4s2 3 1 5" fill="none" stroke="#5fd068" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="16" cy="16" rx="13" ry="4.5" fill="none" stroke="#ffd34d" strokeWidth="1.3" transform="rotate(-20 16 16)" />
    </svg>
  ),
  user: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle cx="16" cy="11" r="6" fill="#f2c9a0" stroke="#a87b52" />
      <path d="M5 29c1-7 5-10 11-10s10 3 11 10z" fill="#3a7bd5" stroke="#244f8f" />
    </svg>
  ),
  power: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pp", "#ff8a5c", "#d23a12")}
      <rect x="3" y="3" width="26" height="26" rx="5" fill="url(#pp)" stroke="#fff" strokeWidth="1.5" />
      <path d="M11 11a7.5 7.5 0 1 0 10 0" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 7v8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  logoff: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pl", "#ffd36b", "#e29a12")}
      <rect x="3" y="3" width="26" height="26" rx="5" fill="url(#pl)" stroke="#fff" strokeWidth="1.5" />
      <path d="M12 9h-3v14h3M15 16h10M21 12l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  computer: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {defs("pc", "#6fb5ff", "#1b5fc2")}
      <rect x="4" y="4" width="24" height="18" rx="1.5" fill="#d8d8d0" stroke="#7f7f78" />
      <rect x="6.5" y="6.5" width="19" height="13" fill="url(#pc)" />
      <path d="M12 26h8l1 3H11z" fill="#bdbdb4" stroke="#7f7f78" />
    </svg>
  ),
};

export function PcIcon({ name, size }: { name: PcIconName; size?: number }) {
  const Cmp = icons[name];
  return <Cmp size={size} />;
}
