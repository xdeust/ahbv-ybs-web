"use client";

import { useEffect, useRef } from "react";

interface GridNode {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let isInView = true;
    let width = 0;
    let height = 0;
    let nodes: GridNode[] = [];

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(185, 28, 28, 0.16)";
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.moveTo(n.ox + 1.5, n.oy);
        ctx.arc(n.ox, n.oy, 1.5, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const init = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 640 ? 56 : 52;
      nodes = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          nodes.push({ ox: x, oy: y, x, y, vx: 0, vy: 0, energy: 0 });
        }
      }
      drawStatic();
    };

    init();
    window.addEventListener("resize", init);

    const draw = () => {
      if (!isInView) {
        animId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const mouse = mouseRef.current;
      const radius = 165;
      let needsNextFrame = mouse.active;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 12;
            n.vx += (dx / dist) * force * 0.12;
            n.vy += (dy / dist) * force * 0.12;
            n.energy = Math.max(n.energy, 1 - dist / radius);
          }
        }

        n.vx += (n.ox - n.x) * 0.1;
        n.vy += (n.oy - n.y) * 0.1;
        n.vx *= 0.8;
        n.vy *= 0.8;
        n.x += n.vx;
        n.y += n.vy;
        n.energy *= 0.9;

        if (
          Math.abs(n.x - n.ox) > 0.15 ||
          Math.abs(n.y - n.oy) > 0.15 ||
          n.energy > 0.02
        ) {
          needsNextFrame = true;
        } else {
          n.x = n.ox;
          n.y = n.oy;
          n.vx = 0;
          n.vy = 0;
          n.energy = 0;
        }

        const r = 1.5 + n.energy * 3;
        const alpha = 0.16 + n.energy * 0.62;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185, 28, 28, ${alpha})`;
        ctx.fill();

        if (n.energy > 0.25 && mouse.active) {
          const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (md < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(185, 28, 28, ${(1 - md / 140) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (needsNextFrame) {
        animId = requestAnimationFrame(draw);
      } else {
        animId = 0;
      }
    };

    const startLoop = () => {
      if (!animId && isInView) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (!isInView && animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onWindowMouseMove = (e: MouseEvent) => {
      if (!isInView) return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        mouseRef.current.active = false;
        if (spotRef.current) spotRef.current.style.opacity = "0";
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseRef.current = { x, y, active: true };
      startLoop();

      if (spotRef.current) {
        spotRef.current.style.opacity = "1";
        spotRef.current.style.background = `radial-gradient(380px circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(185, 28, 28, 0.10), transparent 70%)`;
      }
    };

    window.addEventListener("mousemove", onWindowMouseMove, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onWindowMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {/* Sıfır Maliyetli Statik Radyal Işıklar */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(254, 202, 202, 0.45) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(254, 226, 226, 0.55) 0%, transparent 70%)",
        }}
      />

      <div
        ref={spotRef}
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0"
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
