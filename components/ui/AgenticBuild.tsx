"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface AgentCursorSpec {
  id: string;
  name: string;
  color: string;
  textColor: string;
  xPath: string[];
  yPath: string[];
  delay: number;
}

const DEFAULT_CURSORS: AgentCursorSpec[] = [
  {
    id: "layout",
    name: "Layout-Agent",
    color: "#3b82f6",
    textColor: "#ffffff",
    xPath: ["6%", "34%", "72%", "92%"],
    yPath: ["14%", "28%", "18%", "8%"],
    delay: 0,
  },
  {
    id: "systems",
    name: "Systems-Bot",
    color: "#10b981",
    textColor: "#042f2e",
    xPath: ["88%", "62%", "48%", "86%"],
    yPath: ["22%", "64%", "44%", "78%"],
    delay: 0.06,
  },
  {
    id: "style",
    name: "Style-Agent",
    color: "#f59e0b",
    textColor: "#18181b",
    xPath: ["18%", "52%", "24%", "10%"],
    yPath: ["76%", "52%", "82%", "92%"],
    delay: 0.12,
  },
  {
    id: "copy",
    name: "Copy-Agent",
    color: "#ef4444",
    textColor: "#ffffff",
    xPath: ["44%", "16%", "66%", "96%"],
    yPath: ["40%", "30%", "66%", "46%"],
    delay: 0.08,
  },
];

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
    >
      <path
        d="M3 2L17 8.5L10.6 10.7L8.4 17L3 2Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function triggerAgenticReplay() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => {
    window.dispatchEvent(new CustomEvent("replay-agentic-build"));
  }, 260);
}

interface AgenticSectionProps {
  label: string;
  children: ReactNode;
  immediate?: boolean;
  durationMs?: number;
  cursorCount?: 3 | 4;
  className?: string;
}

export function AgenticSection({
  label,
  children,
  immediate = false,
  durationMs = 950,
  cursorCount = 3,
  className = "",
}: AgenticSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "building" | "ready" | "done">(
    prefersReducedMotion ? "done" : "idle"
  );
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 1200, h: 520 });
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion) return;
      setPhase("idle");
      setReplayNonce((n) => n + 1);
    };
    window.addEventListener("replay-agentic-build", onReplay);
    return () => window.removeEventListener("replay-agentic-build", onReplay);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    let readyTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const startBuild = () => {
      const rect = el.getBoundingClientRect();
      setDims({
        w: Math.round(rect.width),
        h: Math.round(rect.height),
      });
      setPhase("building");

      readyTimer = setTimeout(() => {
        setPhase("ready");
      }, Math.max(450, durationMs - 240));

      doneTimer = setTimeout(() => {
        setPhase("done");
      }, durationMs);
    };

    if (immediate) {
      startBuild();
      return () => {
        if (readyTimer) clearTimeout(readyTimer);
        if (doneTimer) clearTimeout(doneTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          observer.disconnect();
          startBuild();
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (readyTimer) clearTimeout(readyTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [immediate, durationMs, prefersReducedMotion, replayNonce]);

  const isOverlayActive = phase === "building" || phase === "ready";
  const cursors = DEFAULT_CURSORS.slice(0, cursorCount);
  const seconds = durationMs / 1000;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Real Section Content (zero layout shift; reveals cleanly during build) */}
      <motion.div
        animate={
          phase === "idle"
            ? { opacity: 0.12, scale: 0.985 }
            : phase === "building"
            ? { opacity: 0.88, scale: 0.996 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>

      {/* Agentic Construction Overlay: Bounding Box + Corner Handles + Cursor Swarm */}
      <AnimatePresence>
        {isOverlayActive && (
          <motion.div
            key={`overlay-${replayNonce}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 sm:inset-x-4 lg:inset-x-6 inset-y-3 z-20 rounded-[28px] overflow-hidden"
          >
            {/* Subtle Blueprint Grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(59,130,246,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.28) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            {/* Figma-Style Selection Frame */}
            <div
              className="absolute inset-0 rounded-[28px] border-2 transition-colors duration-200"
              style={{
                borderColor: phase === "ready" ? "#10b981" : "#3b82f6",
                borderStyle: phase === "ready" ? "solid" : "dashed",
              }}
            />

            {/* 4 Corner Resize Handles */}
            <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-white border-2 border-[#3b82f6] rounded-[2px]" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-white border-2 border-[#3b82f6] rounded-[2px]" />
            <span className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 bg-white border-2 border-[#3b82f6] rounded-[2px]" />
            <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 bg-white border-2 border-[#3b82f6] rounded-[2px]" />

            {/* Top-Left Build Status Pill */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f172a]/92 text-white border border-white/15 shadow-lg text-[10px] font-mono-tech font-bold uppercase tracking-wider">
              <span
                className={`w-2 h-2 rounded-full ${
                  phase === "ready" ? "bg-emerald-400" : "bg-blue-400 animate-pulse"
                }`}
              />
              <span>&lt;{label} /&gt;</span>
              <span className="opacity-55">·</span>
              <span className={phase === "ready" ? "text-emerald-300" : "text-blue-300"}>
                {phase === "ready" ? "BUILT" : "BUILDING"}
              </span>
            </div>

            {/* Top-Right Live Dimension Badge */}
            <div className="hidden sm:flex absolute top-4 right-4 items-center gap-2 px-2.5 py-1 rounded-full bg-[#0f172a]/90 text-white/90 border border-white/15 shadow-lg text-[10px] font-mono-tech font-semibold tabular-nums">
              <span>
                {dims.w} × {dims.h}
              </span>
              <span className="text-blue-300">{cursorCount} agents</span>
            </div>

            {/* Horizontal Scanline Sweep */}
            <motion.div
              initial={{ top: "0%", opacity: 0.7 }}
              animate={{ top: "100%", opacity: 0 }}
              transition={{ duration: Math.max(0.55, seconds * 0.8), ease: "easeInOut" }}
              className="absolute inset-x-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #3b82f6, var(--theme-accent), transparent)",
              }}
            />

            {/* Multiplayer Agent Cursors Swarm */}
            {cursors.map((cursor) => (
              <motion.div
                key={cursor.id}
                initial={{
                  left: cursor.xPath[0],
                  top: cursor.yPath[0],
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  left: cursor.xPath,
                  top: cursor.yPath,
                  opacity: [0, 1, 1, 0],
                  scale: [0.85, 1, 1, 0.85],
                }}
                transition={{
                  duration: Math.max(0.65, seconds * 0.92),
                  delay: cursor.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -translate-x-1 -translate-y-1 flex items-start"
              >
                <CursorArrow color={cursor.color} />
                <span
                  className="ml-1 mt-3 px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-md"
                  style={{
                    backgroundColor: cursor.color,
                    color: cursor.textColor,
                  }}
                >
                  {cursor.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AgenticTypewriterProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
}

export function AgenticTypewriter({
  text,
  speedMs = 34,
  startDelayMs = 120,
  className = "",
}: AgenticTypewriterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? text.length : 0
  );
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion) return;
      setVisibleCount(0);
      setReplayNonce((n) => n + 1);
    };
    window.addEventListener("replay-agentic-build", onReplay);
    return () => window.removeEventListener("replay-agentic-build", onReplay);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startTimer = setTimeout(() => {
      let current = 0;
      intervalId = setInterval(() => {
        current += 1;
        setVisibleCount(current);
        if (current >= text.length && intervalId) {
          clearInterval(intervalId);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs, prefersReducedMotion, replayNonce]);

  const isTyping = visibleCount < text.length;

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        {text.slice(0, visibleCount)}
        {isTyping && (
          <span className="inline-flex items-center align-baseline">
            <span className="inline-block w-[3px] h-[0.82em] bg-white ml-0.5 animate-pulse align-middle" />
          </span>
        )}
      </span>
    </span>
  );
}
