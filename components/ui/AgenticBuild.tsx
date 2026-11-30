"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layers, MousePointer2, RotateCcw, Sparkles } from "lucide-react";

export type AgentRole = "layout" | "systems" | "style" | "copy";

const AGENT_STYLES: Record<
  AgentRole,
  { name: string; color: string; textColor: string }
> = {
  layout: { name: "Layout-Agent", color: "#3b82f6", textColor: "#ffffff" },
  systems: { name: "Systems-Bot", color: "#10b981", textColor: "#042f2e" },
  style: { name: "Style-Agent", color: "#f59e0b", textColor: "#18181b" },
  copy: { name: "Copy-Agent", color: "#ef4444", textColor: "#ffffff" },
};

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]"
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
    window.dispatchEvent(new CustomEvent("agentic-replay"));
  }, 220);
}

export function triggerAgenticSkip() {
  window.dispatchEvent(new CustomEvent("agentic-skip"));
}

interface AgenticSlotProps {
  label: string;
  agent?: AgentRole;
  children: ReactNode;
  immediate?: boolean;
  delayMs?: number;
  dragDurationMs?: number;
  roundedClass?: string;
  className?: string;
}

/**
 * Element-level agentic builder:
 * 1. Starts empty (reserving exact layout space so scroll never jumps).
 * 2. When triggered (on mount for hero, on scroll for sections below),
 *    a labeled agent cursor locks onto the bottom-right handle and physically
 *    drags a wireframe bounding box open from 12% x 12% to 100% x 100%.
 * 3. Snaps the real UI component into the box, flashes an emerald "BUILT" border,
 *    and releases the cursor cleanly.
 */
export function AgenticSlot({
  label,
  agent = "layout",
  children,
  immediate = false,
  delayMs = 0,
  dragDurationMs = 620,
  roundedClass = "rounded-3xl",
  className = "",
}: AgenticSlotProps) {
  const prefersReducedMotion = useReducedMotion();
  const slotRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"waiting" | "dragging" | "snapping" | "done">(
    prefersReducedMotion ? "done" : "waiting"
  );
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 480, h: 280 });
  const [replayNonce, setReplayNonce] = useState(0);

  const spec = AGENT_STYLES[agent];

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion) return;
      setPhase("waiting");
      setReplayNonce((n) => n + 1);
    };
    const onSkip = () => {
      setPhase("done");
    };
    window.addEventListener("agentic-replay", onReplay);
    window.addEventListener("agentic-skip", onSkip);
    return () => {
      window.removeEventListener("agentic-replay", onReplay);
      window.removeEventListener("agentic-skip", onSkip);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    const el = slotRef.current;
    if (!el) return;

    let delayTimer: ReturnType<typeof setTimeout> | null = null;
    let snapTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const runSequence = () => {
      const rect = el.getBoundingClientRect();
      setDims({
        w: Math.max(120, Math.round(rect.width)),
        h: Math.max(80, Math.round(rect.height)),
      });

      delayTimer = setTimeout(() => {
        window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: true } }));
        setPhase("dragging");

        snapTimer = setTimeout(() => {
          setPhase("snapping");
        }, dragDurationMs);

        doneTimer = setTimeout(() => {
          setPhase("done");
          window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: false } }));
        }, dragDurationMs + 360);
      }, delayMs);
    };

    if (immediate) {
      runSequence();
      return () => {
        if (delayTimer) clearTimeout(delayTimer);
        if (snapTimer) clearTimeout(snapTimer);
        if (doneTimer) clearTimeout(doneTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          observer.disconnect();
          runSequence();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (delayTimer) clearTimeout(delayTimer);
      if (snapTimer) clearTimeout(snapTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [immediate, delayMs, dragDurationMs, prefersReducedMotion, replayNonce]);

  const dragSec = dragDurationMs / 1000;

  return (
    <div ref={slotRef} className={`relative ${className}`}>
      {/* Real Content: hidden while waiting/dragging, pops cleanly in on snap */}
      <motion.div
        animate={
          phase === "waiting" || phase === "dragging"
            ? { opacity: 0, scale: 0.96 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="h-full"
      >
        {children}
      </motion.div>

      {/* Subtle empty blueprint placeholder while waiting in queue */}
      {phase === "waiting" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${roundedClass} border border-dashed opacity-25`}
          style={{ borderColor: "var(--theme-border)" }}
        />
      )}

      {/* Active Wireframe Drag Box + Cursor Locked to Bottom-Right Resize Handle */}
      <AnimatePresence>
        {(phase === "dragging" || phase === "snapping") && (
          <motion.div
            key={`wireframe-${replayNonce}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
          >
            <motion.div
              initial={{ width: "16%", height: "18%" }}
              animate={{ width: "100%", height: "100%" }}
              transition={{ duration: dragSec, ease: [0.22, 1, 0.36, 1] }}
              className={`relative ${roundedClass} border-2 overflow-visible`}
              style={{
                borderColor: phase === "snapping" ? "#10b981" : spec.color,
                backgroundColor:
                  phase === "snapping" ? "transparent" : "rgba(15, 23, 42, 0.08)",
                backgroundImage:
                  phase === "snapping"
                    ? undefined
                    : "linear-gradient(to right, rgba(59,130,246,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.18) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            >
              {/* 4 Figma Corner Handles */}
              <span
                className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "snapping" ? "#10b981" : spec.color }}
              />
              <span
                className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "snapping" ? "#10b981" : spec.color }}
              />
              <span
                className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "snapping" ? "#10b981" : spec.color }}
              />
              <span
                className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "snapping" ? "#10b981" : spec.color }}
              />

              {/* Top-Left Layer Frame Label */}
              <div
                className="absolute -top-6 left-0 px-2 py-0.5 rounded-md text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-sm flex items-center gap-1.5"
                style={{
                  backgroundColor: phase === "snapping" ? "#10b981" : spec.color,
                  color: phase === "snapping" ? "#042f2e" : spec.textColor,
                }}
              >
                <span>{label}</span>
                <span className="opacity-75">·</span>
                <span>{phase === "snapping" ? "DONE" : `${dims.w}×${dims.h}`}</span>
              </div>

              {/* Agent Cursor Locked to Bottom-Right Handle While Dragging */}
              <div className="absolute -bottom-2 -right-2 flex items-start">
                <CursorArrow color={spec.color} />
                <span
                  className="ml-1 mt-3 px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-md"
                  style={{
                    backgroundColor: spec.color,
                    color: spec.textColor,
                  }}
                >
                  {spec.name}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Sleek bottom Figma-style Agentic Build toolbar (matches the video's bottom HUD)
 * Appears when agents are building and lets the user Skip or Replay at any time.
 */
export function AgenticBuildHUD() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const onActivity = (e: Event) => {
      const custom = e as CustomEvent<{ active: boolean }>;
      setActiveCount((prev) =>
        custom.detail?.active ? prev + 1 : Math.max(0, prev - 1)
      );
    };
    const onSkip = () => setActiveCount(0);
    window.addEventListener("agentic-activity", onActivity);
    window.addEventListener("agentic-skip", onSkip);
    return () => {
      window.removeEventListener("agentic-activity", onActivity);
      window.removeEventListener("agentic-skip", onSkip);
    };
  }, []);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {activeCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-3.5 py-2 rounded-full bg-[#0f172a]/95 text-white border border-white/15 shadow-2xl backdrop-blur-md flex items-center gap-3 text-[11px] font-mono-tech"
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>AGENTIC BUILD</span>
          </span>

          <span className="h-3.5 w-px bg-white/15" />

          <span className="inline-flex items-center gap-1.5 text-white/85">
            <MousePointer2 className="w-3 h-3 text-blue-400" />
            <span>{activeCount} active</span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-white/60">
            <Layers className="w-3 h-3" />
            <span>Live Canvas</span>
          </span>

          <button
            type="button"
            onClick={triggerAgenticSkip}
            className="ml-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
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
  speedMs = 40,
  startDelayMs = 420,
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
    const onSkip = () => {
      setVisibleCount(text.length);
    };
    window.addEventListener("agentic-replay", onReplay);
    window.addEventListener("agentic-skip", onSkip);
    return () => {
      window.removeEventListener("agentic-replay", onReplay);
      window.removeEventListener("agentic-skip", onSkip);
    };
  }, [prefersReducedMotion, text.length]);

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

  const isTyping = visibleCount > 0 && visibleCount < text.length;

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

export function ReplayBuildButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={triggerAgenticReplay}
      className={className}
    >
      <RotateCcw className="w-3.5 h-3.5" />
      <span>Replay Build</span>
    </button>
  );
}
