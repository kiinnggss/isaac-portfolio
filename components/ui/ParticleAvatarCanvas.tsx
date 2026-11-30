"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  a: number;
  size: number;
}

interface ParticleAvatarCanvasProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  burstSignal?: number;
  className?: string;
}

export default function ParticleAvatarCanvas({
  src,
  alt,
  width = 160,
  height = 200,
  burstSignal = 0,
  className = "",
}: ParticleAvatarCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });
  const [ready, setReady] = useState(false);

  // Trigger full scatter burst when clicked
  useEffect(() => {
    if (!burstSignal || prefersReducedMotion) return;
    const cx = width / 2;
    const cy = height / 2;
    for (const p of particlesRef.current) {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const force = 5 + Math.random() * 9;
      p.vx += (dx / dist) * force + (Math.random() - 0.5) * 4;
      p.vy += (dy / dist) * force - Math.random() * 3;
    }
  }, [burstSignal, width, height, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Extra padding around the avatar so scattered particles can drift freely without hard box clipping
    const pad = 42;
    const cw = width + pad * 2;
    const ch = height + pad * 2;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let cancelled = false;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      // Fit image inside width x height preserving aspect ratio
      const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      offCtx.clearRect(0, 0, width, height);
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = 2;
      const particles: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const a = imageData[idx + 3];
          if (a < 32) continue;

          const px = x + pad;
          const py = y + pad;
          particles.push({
            ox: px,
            oy: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            r: imageData[idx],
            g: imageData[idx + 1],
            b: imageData[idx + 2],
            a: a / 255,
            size: step + 0.35,
          });
        }
      }

      particlesRef.current = particles;
      setReady(true);

      const radius = 56;
      const radiusSq = radius * radius;
      const spring = 0.085;
      const friction = 0.84;

      const animate = () => {
        if (cancelled) return;
        ctx.clearRect(0, 0, cw, ch);

        const ptr = pointerRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq) || 0.001;
              const falloff = (radius - dist) / radius;
              const push = falloff * falloff * 11;
              p.vx += (dx / dist) * push + ptr.vx * falloff * 0.45 + (Math.random() - 0.5) * falloff * 2.2;
              p.vy += (dy / dist) * push + ptr.vy * falloff * 0.45 - falloff * 1.4;
            }
          }

          // Spring back to original pixel
          p.vx += (p.ox - p.x) * spring;
          p.vy += (p.oy - p.y) * spring;

          p.vx *= friction;
          p.vy *= friction;

          p.x += p.vx;
          p.y += p.vy;

          const disp = Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy);
          const alpha = disp > 4 ? Math.max(0.28, p.a - disp * 0.006) : p.a;
          const size = disp > 6 ? Math.max(1.4, p.size - disp * 0.012) : p.size;

          ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha.toFixed(2)})`;
          ctx.fillRect(p.x, p.y, size, size);
        }

        // Decay pointer velocity smoothly
        ptr.vx *= 0.72;
        ptr.vy *= 0.72;

        rafId = window.requestAnimationFrame(animate);
      };

      rafId = window.requestAnimationFrame(animate);
    };

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src, width, height, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`object-contain select-none ${className}`}
      />
    );
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const prev = pointerRef.current;
    pointerRef.current = {
      x: nx,
      y: ny,
      vx: prev.active ? Math.max(-18, Math.min(18, nx - prev.x)) : 0,
      vy: prev.active ? Math.max(-18, Math.min(18, ny - prev.y)) : 0,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.vx = 0;
    pointerRef.current.vy = 0;
  };

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`pointer-events-auto cursor-crosshair transition-opacity duration-300 drop-shadow-[0_14px_22px_rgba(0,0,0,0.28)] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
      {!ready && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-contain select-none"
        />
      )}
    </div>
  );
}
