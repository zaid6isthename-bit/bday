"use client";

import React, { useEffect, useRef } from "react";

interface StarFieldProps {
  density?: "low" | "medium" | "high";
  speed?: number;
}

export const StarField: React.FC<StarFieldProps> = ({
  density = "medium",
  speed = 0.35,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      targetOffsetX = nx * 18;
      targetOffsetY = ny * 18;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const count = density === "high" ? 200 : density === "medium" ? 130 : 65;
    const stars: Array<{
      x: number;
      y: number;
      z: number;
      size: number;
      color: string;
      alpha: number;
      alphaDelta: number;
    }> = [];

    const colors = ["#F4EFE6", "#E8D8B9", "#D9C7F2", "#9A78D5", "#FFFFFF"];

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.4,
        size: Math.random() * 1.6 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.7 + 0.15,
        alphaDelta: (Math.random() * 0.012 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate pointer parallax
      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.03;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.03;

      const bgGrad = ctx.createRadialGradient(
        width / 2 + currentOffsetX * 2,
        height / 3 + currentOffsetY * 2,
        80,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, "rgba(26, 30, 56, 0.35)");
      bgGrad.addColorStop(1, "rgba(11, 13, 23, 0.96)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.y -= speed * s.z * 0.18;
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }

        s.alpha += s.alphaDelta;
        if (s.alpha <= 0.1 || s.alpha >= 0.9) {
          s.alphaDelta *= -1;
        }

        const drawX = (s.x - currentOffsetX * s.z + width) % width;
        const drawY = s.y - currentOffsetY * s.z;

        ctx.save();
        ctx.globalAlpha = Math.max(0.05, Math.min(0.95, s.alpha));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.size * (0.65 + s.z * 0.25), 0, Math.PI * 2);
        ctx.fill();

        if (s.size > 1.7) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = s.color;
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [density, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
};
