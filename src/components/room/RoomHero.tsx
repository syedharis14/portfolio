"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/content/profile";
import { Desktop, type Power } from "../pc/Desktop";
import { Hero } from "../sections/Hero";

function RoomLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-pixel text-[10px] text-ink-faint animate-pulse-glow">loading room…</span>
    </div>
  );
}

const RoomScene = dynamic(() => import("./RoomScene"), { ssr: false, loading: () => <RoomLoading /> });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Homepage hero: a voxel bedroom from 2010. Click the monitor and the camera
 * flies into a working "Haris OS" desktop built from the site's content.
 * Falls back to the classic hero when WebGL isn't available.
 */
export function RoomHero() {
  const router = useRouter();
  const reduce = !!useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [focused, setFocused] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [power, setPower] = useState<Power>("standby");
  const [lampOn, setLampOn] = useState(true);

  useEffect(() => {
    // feature detection has to run in the browser
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(hasWebGL());
  }, []);

  const enter = useCallback(() => {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    setFocused(true);
  }, [reduce]);
  const exit = useCallback(() => setFocused(false), []);

  const onArrive = useCallback((a: boolean) => {
    setArrived(a);
    if (a) setPower((p) => (p === "standby" || p === "off" ? "booting" : p));
  }, []);
  const onBooted = useCallback(() => setPower("on"), []);
  const onShutdownRequest = useCallback(() => setPower("shutting"), []);
  const onPoweredOff = useCallback(() => {
    setPower("off");
    setFocused(false);
  }, []);
  const onNavigate = useCallback(
    (href: string) => {
      setFocused(false);
      router.push(href);
    },
    [router],
  );

  // while using the PC: lock page scroll, Esc steps back into the room
  useEffect(() => {
    if (!focused) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocused(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [focused]);

  if (webgl === false) return <Hero />;

  const interactive = focused && arrived;
  const screenOn = power !== "off";

  return (
    <section className="relative isolate h-[100svh] min-h-[540px] w-full overflow-hidden bg-void">
      <div className="absolute inset-0">
        {webgl && (
          <RoomScene
            focused={focused}
            interactive={interactive}
            reduceMotion={reduce}
            lampOn={lampOn}
            screenOn={screenOn}
            onArrive={onArrive}
            onMonitorClick={enter}
            onLampToggle={() => setLampOn((v) => !v)}
            screen={
              <Desktop
                power={power}
                interactive={interactive}
                reduceMotion={reduce}
                onBooted={onBooted}
                onPoweredOff={onPoweredOff}
                onShutdownRequest={onShutdownRequest}
                onLogOff={exit}
                onNavigate={onNavigate}
              />
            }
          />
        )}
      </div>

      {/* intro copy */}
      <AnimatePresence>
        {!focused && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute left-0 top-0 z-30 px-5 pt-24 sm:px-8 sm:pt-28"
          >
            <p className="font-pixel text-[10px] text-gold">My Room, 2010</p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-dim sm:text-base">
              {profile.roles.slice(1, 3).join(" · ")}. Where it started: a beige PC and a lot of late nights.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* bottom hint / back control */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-2 px-5 pb-6">
        <AnimatePresence mode="wait">
          {!focused ? (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex flex-col items-center gap-2"
            >
              <button
                onClick={enter}
                className="inline-flex items-center gap-2 border border-grass/40 bg-panel/80 px-4 py-2.5 text-sm text-ink backdrop-blur hover:border-grass hover:text-grass"
              >
                <span className="h-1.5 w-1.5 animate-pulse-glow bg-grass" />
                Click the monitor to use the PC
              </button>
              <p className="font-mono text-[11px] text-ink-faint">
                <span className="hidden portrait:inline">Turn your phone sideways for the best view · </span>
                the lamp works too · scroll for the rest
              </p>
            </motion.div>
          ) : (
            <motion.button
              key="back"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={exit}
              className="inline-flex items-center gap-2 border border-line-2 bg-panel/80 px-4 py-2 font-mono text-xs text-ink-dim backdrop-blur hover:text-ink"
            >
              ← Back to the room <span className="text-ink-faint">(Esc)</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
