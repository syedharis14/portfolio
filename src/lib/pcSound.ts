/**
 * Retro PC sound effects, synthesised with Web Audio (no audio assets).
 * Every function is a silent no-op where Web Audio isn't available.
 */

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const w = window as unknown as {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const AC = w.AudioContext ?? w.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  ac: AudioContext,
  out: AudioNode,
  freq: number,
  start: number,
  dur: number,
  peak: number,
  type: OscillatorType = "sine",
) {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(peak, start + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(out);
  o.start(start);
  o.stop(start + dur + 0.05);
}

/** Soft rising pad chord, an original "boot complete" chime. */
export function playStartup() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.22;
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;
  master.connect(lp).connect(ac.destination);
  // Ab major add9, rolled upwards
  const notes = [207.65, 311.13, 415.3, 466.16, 622.25];
  notes.forEach((f, i) => {
    tone(ac, master, f, t + i * 0.16, 2.2 - i * 0.15, 0.5, "triangle");
    tone(ac, master, f * 2, t + i * 0.16 + 0.02, 1.2, 0.08, "sine");
  });
}

/** Descending two-note "goodbye". */
export function playShutdown() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.2;
  master.connect(ac.destination);
  [622.25, 466.16, 311.13, 207.65].forEach((f, i) => {
    tone(ac, master, f, t + i * 0.18, 0.9, 0.45, "triangle");
  });
}

/** Tiny UI tick for opening windows / menus. */
export function playClick() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.12;
  master.connect(ac.destination);
  tone(ac, master, 1400, t, 0.05, 0.6, "square");
}

/** The classic "error" ding: two quick tones. */
export function playDing() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.18;
  master.connect(ac.destination);
  tone(ac, master, 880, t, 0.35, 0.5, "sine");
  tone(ac, master, 660, t + 0.09, 0.4, 0.4, "sine");
}
