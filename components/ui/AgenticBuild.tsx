"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layers, MousePointer2, Paintbrush, RotateCcw, Sparkles } from "lucide-react";

export type AgentRole = "layout" | "systems" | "style" | "copy" | "nav" | "theme";

const AGENT_STYLES: Record<
  AgentRole,
  { name: string; color: string; textColor: string }
> = {
  layout: { name: "Layout-Agent", color: "#3b82f6", textColor: "#ffffff" },
  systems: { name: "Systems-Bot", color: "#10b981", textColor: "#042f2e" },
  style: { name: "Style-Agent", color: "#f59e0b", textColor: "#18181b" },
  copy: { name: "Copy-Agent", color: "#ef4444", textColor: "#ffffff" },
  nav: { name: "Nav-Agent", color: "#a855f7", textColor: "#ffffff" },
  theme: { name: "Theme-Painter", color: "#ec4899", textColor: "#ffffff" },
};

function CursorArrow({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_3px_6px_rgba(0,0,0,0.55)]"
    >
      <path
        d="M3 2L17 8.5L10.6 10.7L8.4 17L3 2Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.7"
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

/**
 * Full-viewport raw blueprint backdrop that gets visibly painted over
 * with the live theme background color by Theme-Painter + a swarm of cursors.
 */
export function AgenticBackgroundPainter() {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"blueprint" | "painting" | "done">(
    prefersReducedMotion ? "done" : "blueprint"
  );
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion) return;
      setStage("blueprint");
      setReplayNonce((n) => n + 1);
    };
    const onSkip = () => setStage("done");
    window.addEventListener("agentic-replay", onReplay);
    window.addEventListener("agentic-skip", onSkip);
    return () => {
      window.removeEventListener("agentic-replay", onReplay);
      window.removeEventListener("agentic-skip", onSkip);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage("done");
      return;
    }

    window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: true } }));

    const startPaint = setTimeout(() => {
      setStage("painting");
    }, 120);

    const finishPaint = setTimeout(() => {
      setStage("done");
      window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: false } }));
    }, 1550);

    return () => {
      clearTimeout(startPaint);
      clearTimeout(finishPaint);
    };
  }, [prefersReducedMotion, replayNonce]);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key={`bg-paint-${replayNonce}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
        >
          {/* Raw Dark Blueprint Canvas that shrinks away as Theme-Painter paints the real background */}
          <motion.div
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            animate={
              stage === "painting"
                ? { clipPath: "inset(0% 0% 0% 100%)" }
                : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#0b101b]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(59,130,246,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.16) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            {/* Subtle CAD canvas watermark */}
            <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-mono-tech text-blue-300 flex items-center gap-2">
              <Paintbrush className="w-3.5 h-3.5 text-pink-400" />
              <span>CANVAS.INIT → PAINTING THEME BACKGROUND</span>
            </div>
          </motion.div>

          {/* Glowing vertical paint-edge sweep line */}
          <motion.div
            initial={{ left: "0%", opacity: 1 }}
            animate={
              stage === "painting"
                ? { left: "100%", opacity: [1, 1, 0] }
                : { left: "0%", opacity: 1 }
            }
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 w-[3px] shadow-[0_0_24px_4px_rgba(236,72,153,0.75)]"
            style={{
              background:
                "linear-gradient(180deg, #ec4899, var(--theme-accent), #3b82f6)",
            }}
          />

          {/* Theme-Painter Cursor sweeping across the viewport painting the background */}
          <motion.div
            initial={{ left: "2%", top: "18%", opacity: 0 }}
            animate={
              stage === "painting"
                ? {
                    left: ["2%", "32%", "66%", "98%"],
                    top: ["18%", "42%", "28%", "64%"],
                    opacity: [1, 1, 1, 0],
                  }
                : { left: "2%", top: "18%", opacity: 1 }
            }
            transition={{ duration: 1.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-30 flex items-start"
          >
            <CursorArrow color={AGENT_STYLES.theme.color} size={24} />
            <span
              className="ml-1.5 mt-3.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-bold whitespace-nowrap shadow-xl border border-white/25"
              style={{
                backgroundColor: AGENT_STYLES.theme.color,
                color: AGENT_STYLES.theme.textColor,
              }}
            >
              Theme-Painter · bg fill
            </span>
          </motion.div>

          {/* Secondary ambient grid cursor sketching guidelines in parallel */}
          <motion.div
            initial={{ left: "86%", top: "78%", opacity: 0 }}
            animate={
              stage === "painting"
                ? {
                    left: ["86%", "52%", "22%", "8%"],
                    top: ["78%", "68%", "82%", "50%"],
                    opacity: [0, 1, 1, 0],
                  }
                : { left: "86%", top: "78%", opacity: 0 }
            }
            transition={{ duration: 1.2, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-30 flex items-start"
          >
            <CursorArrow color={AGENT_STYLES.style.color} size={22} />
            <span
              className="ml-1.5 mt-3.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-bold whitespace-nowrap shadow-xl border border-black/15"
              style={{
                backgroundColor: AGENT_STYLES.style.color,
                color: AGENT_STYLES.style.textColor,
              }}
            >
              Style-Agent · tokens
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AgenticSlotProps {
  label: string;
  agent?: AgentRole;
  secondaryAgent?: AgentRole;
  children: ReactNode;
  immediate?: boolean;
  delayMs?: number;
  dragDurationMs?: number;
  roundedClass?: string;
  className?: string;
}

/**
 * Multi-cursor element builder:
 * 1. Starts empty on blueprint outline (reserving exact layout height).
 * 2. Primary agent cursor locks onto bottom-right resize handle and drags
 *    the wireframe box open from 12% x 14% to 100% x 100%.
 * 3. Secondary agent cursor sweeps across painting the card fill + content
 *    with a visible clip-path wipe and click-ripple ring.
 */
export function AgenticSlot({
  label,
  agent = "layout",
  secondaryAgent,
  children,
  immediate = false,
  delayMs = 0,
  dragDurationMs = 720,
  roundedClass = "rounded-3xl",
  className = "",
}: AgenticSlotProps) {
  const prefersReducedMotion = useReducedMotion();
  const slotRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"waiting" | "dragging" | "painting" | "done">(
    prefersReducedMotion ? "done" : "waiting"
  );
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 480, h: 280 });
  const [replayNonce, setReplayNonce] = useState(0);

  const primarySpec = AGENT_STYLES[agent];
  const fallbackSecondary: AgentRole =
    agent === "layout"
      ? "style"
      : agent === "systems"
      ? "copy"
      : agent === "style"
      ? "layout"
      : "systems";
  const paintSpec = AGENT_STYLES[secondaryAgent ?? fallbackSecondary];

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion) return;
      setPhase("waiting");
      setReplayNonce((n) => n + 1);
    };
    const onSkip = () => setPhase("done");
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
    let paintTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const runSequence = () => {
      const rect = el.getBoundingClientRect();
      setDims({
        w: Math.max(120, Math.round(rect.width)),
        h: Math.max(64, Math.round(rect.height)),
      });

      delayTimer = setTimeout(() => {
        window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: true } }));
        setPhase("dragging");

        paintTimer = setTimeout(() => {
          setPhase("painting");
        }, dragDurationMs);

        doneTimer = setTimeout(() => {
          setPhase("done");
          window.dispatchEvent(new CustomEvent("agentic-activity", { detail: { active: false } }));
        }, dragDurationMs + 520);
      }, delayMs);
    };

    if (immediate) {
      runSequence();
      return () => {
        if (delayTimer) clearTimeout(delayTimer);
        if (paintTimer) clearTimeout(paintTimer);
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
        threshold: 0.06,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (delayTimer) clearTimeout(delayTimer);
      if (paintTimer) clearTimeout(paintTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [immediate, delayMs, dragDurationMs, prefersReducedMotion, replayNonce]);

  const dragSec = dragDurationMs / 1000;

  return (
    <div ref={slotRef} className={`relative ${className}`}>
      {/* Real Content: hidden during wireframe drag, then wiped in horizontally as Style cursor paints it */}
      <motion.div
        animate={
          phase === "waiting" || phase === "dragging"
            ? { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }
            : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        {children}
      </motion.div>

      {/* Subtle dashed slot outline while queued */}
      {phase === "waiting" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${roundedClass} border-2 border-dashed opacity-20`}
          style={{ borderColor: primarySpec.color }}
        />
      )}

      {/* Active Multi-Cursor Wireframe Drag + Paint Wipe Overlay */}
      <AnimatePresence>
        {(phase === "dragging" || phase === "painting") && (
          <motion.div
            key={`wireframe-${replayNonce}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30"
          >
            <motion.div
              initial={{ width: "14%", height: "16%" }}
              animate={{ width: "100%", height: "100%" }}
              transition={{ duration: dragSec, ease: [0.22, 1, 0.36, 1] }}
              className={`relative ${roundedClass} border-2 overflow-visible`}
              style={{
                borderColor: phase === "painting" ? "#10b981" : primarySpec.color,
                borderStyle: phase === "painting" ? "solid" : "dashed",
                backgroundColor:
                  phase === "painting" ? "transparent" : "rgba(11, 16, 27, 0.16)",
                backgroundImage:
                  phase === "painting"
                    ? undefined
                    : "linear-gradient(to right, rgba(59,130,246,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.22) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            >
              {/* 4 Corner Handles */}
              <span
                className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "painting" ? "#10b981" : primarySpec.color }}
              />
              <span
                className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "painting" ? "#10b981" : primarySpec.color }}
              />
              <span
                className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "painting" ? "#10b981" : primarySpec.color }}
              />
              <span
                className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 rounded-[2px]"
                style={{ borderColor: phase === "painting" ? "#10b981" : primarySpec.color }}
              />

              {/* Top-Left Layer Frame Tag */}
              <div
                className="absolute -top-6 left-0 px-2.5 py-0.5 rounded-md text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-md flex items-center gap-1.5"
                style={{
                  backgroundColor: phase === "painting" ? "#10b981" : primarySpec.color,
                  color: phase === "painting" ? "#042f2e" : primarySpec.textColor,
                }}
              >
                <span>{label}</span>
                <span className="opacity-75">·</span>
                <span>{phase === "painting" ? "PAINTING FILL" : `${dims.w}×${dims.h}`}</span>
              </div>

              {/* Primary Cursor Locked to Bottom-Right Resize Handle */}
              <div className="absolute -bottom-2.5 -right-2.5 flex items-start">
                <div className="relative">
                  {phase === "painting" && (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0.9 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute -inset-2 rounded-full border-2"
                      style={{ borderColor: primarySpec.color }}
                    />
                  )}
                  <CursorArrow color={primarySpec.color} size={22} />
                </div>
                <span
                  className="ml-1 mt-3.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-lg border border-white/20"
                  style={{
                    backgroundColor: primarySpec.color,
                    color: primarySpec.textColor,
                  }}
                >
                  {primarySpec.name}
                </span>
              </div>

              {/* Secondary Cursor Sweeping Across to Paint Fill & Content */}
              {phase === "painting" && (
                <motion.div
                  initial={{ left: "4%", top: "24%", opacity: 0 }}
                  animate={{
                    left: ["4%", "55%", "96%"],
                    top: ["24%", "52%", "32%"],
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute z-40 flex items-start"
                >
                  <CursorArrow color={paintSpec.color} size={20} />
                  <span
                    className="ml-1 mt-3 px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-bold whitespace-nowrap shadow-lg border border-white/20"
                    style={{
                      backgroundColor: paintSpec.color,
                      color: paintSpec.textColor,
                    }}
                  >
                    {paintSpec.name}
                  </span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Floating bottom Figma-style Agentic Build HUD pill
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
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0f172a]/95 text-white border border-white/15 shadow-2xl backdrop-blur-md flex items-center gap-3 text-[11px] font-mono-tech"
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>AGENTIC BUILD</span>
          </span>

          <span className="h-3.5 w-px bg-white/15" />

          <span className="inline-flex items-center gap-1.5 text-white/90">
            <MousePointer2 className="w-3 h-3 text-blue-400" />
            <span>{Math.max(2, activeCount * 2)} cursors active</span>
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
  showCursorTag?: boolean;
  className?: string;
}

export function AgenticTypewriter({
  text,
  speedMs = 42,
  startDelayMs = 600,
  showCursorTag = true,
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
          <span className="relative inline-flex items-center align-baseline">
            <span className="inline-block w-[4px] h-[0.82em] bg-white ml-0.5 animate-pulse align-middle" />
            {showCursorTag && (
              <span className="absolute -top-6 left-1 px-2 py-0.5 rounded-full bg-[#ef4444] text-white text-[10px] font-mono-tech font-bold tracking-normal normal-case whitespace-nowrap shadow-lg">
                Copy-Agent
              </span>
            )}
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
