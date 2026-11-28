"use client";

import React, { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

const COLORS = [
  "255, 248, 232", // Bright Moon Ivory
  "232, 216, 185", // Parchment Gold
  "200, 169, 106", // Antique Gold
  "217, 199, 242", // Soft Lilac
];

const WAND_WIDTH = 8;
const WAND_HEIGHT = 96;
const TIP_X = WAND_WIDTH / 2; // 4px
const TIP_Y = 1; // 1px from top edge

export const WandCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const wandRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, visible: false });
  const lastSpawnRef = useRef({ x: -100, y: -100 });
  const particlesRef = useRef<Particle[]>([]);

  // Detect pointer capability on mount
  useEffect(() => {
    const hasFinePointer =
      window.matchMedia("(any-pointer: fine)").matches ||
      window.matchMedia("(pointer: fine)").matches;
    if (hasFinePointer) {
      setEnabled(true);
    }
  }, []);

  // Setup cursor tracking + canvas particle loop AFTER enabled === true so canvasRef is mounted
  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("wand-cursor-active");
    document.body.classList.add("wand-cursor-active");

    const spawnParticles = (x: number, y: number, count: number, spread = 0.7) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.15 + Math.random() * 0.85) * spread;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 3,
          y: y + (Math.random() - 0.5) * 3,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + 0.18,
          size: 1.4 + Math.random() * 2.0,
          alpha: 0.85 + Math.random() * 0.15,
          decay: 0.025 + Math.random() * 0.025, // short, delicate ~0.4–0.6s trail
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      if (particlesRef.current.length > 100) {
        particlesRef.current.splice(0, particlesRef.current.length - 100);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      posRef.current = { x, y, visible: true };

      if (wandRef.current) {
        wandRef.current.style.opacity = "1";
        wandRef.current.style.transform = `translate3d(${x - TIP_X}px, ${y - TIP_Y}px, 0) rotate(-30deg)`;
      }

      if (lastSpawnRef.current.x < 0) {
        lastSpawnRef.current = { x, y };
        spawnParticles(x, y, 2, 0.5);
        return;
      }

      const dx = x - lastSpawnRef.current.x;
      const dy = y - lastSpawnRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist >= 3) {
        const steps = Math.min(4, Math.floor(dist / 6) + 1);
        for (let s = 0; s < steps; s++) {
          const t = (s + 1) / steps;
          spawnParticles(
            lastSpawnRef.current.x + dx * t,
            lastSpawnRef.current.y + dy * t,
            1,
            0.55
          );
        }
        lastSpawnRef.current = { x, y };
      }
    };

    const handleDown = (e: MouseEvent) => {
      spawnParticles(e.clientX, e.clientY, 9, 1.35);
    };

    const handleLeave = () => {
      posRef.current.visible = false;
      lastSpawnRef.current = { x: -100, y: -100 };
      if (wandRef.current) {
        wandRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    let rafId = 0;

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const tick = () => {
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const list = particlesRef.current;
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;

          if (p.alpha <= 0.01) {
            list.splice(i, 1);
            continue;
          }

          const radius = p.size * 3.2;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
          grad.addColorStop(0.35, `rgba(${p.color}, ${p.alpha * 0.55})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle warm Lumos pinpoint glow at the wand tip
        if (posRef.current.visible) {
          const { x, y } = posRef.current;
          const tipGrad = ctx.createRadialGradient(x, y, 0, x, y, 10);
          tipGrad.addColorStop(0, "rgba(255, 250, 235, 0.85)");
          tipGrad.addColorStop(0.35, "rgba(232, 216, 185, 0.35)");
          tipGrad.addColorStop(1, "rgba(232, 216, 185, 0)");
          ctx.fillStyle = tipGrad;
          ctx.beginPath();
          ctx.arc(x, y, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("wand-cursor-active");
      document.body.classList.remove("wand-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[9998] pointer-events-none"
        aria-hidden="true"
      />
      <div
        ref={wandRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none select-none"
        style={{
          width: `${WAND_WIDTH}px`,
          height: `${WAND_HEIGHT}px`,
          transformOrigin: `${TIP_X}px ${TIP_Y}px`,
          opacity: 0,
          willChange: "transform",
          filter: "drop-shadow(0 2px 6px rgba(0, 0, 0, 0.7))",
        }}
      >
        <img
          src="/images/wand-cursor.png"
          alt=""
          width={WAND_WIDTH}
          height={WAND_HEIGHT}
          className="w-full h-full block object-contain pointer-events-none"
          draggable={false}
        />
      </div>
    </>
  );
};
