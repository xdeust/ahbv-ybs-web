"use client";

import { useRef } from "react";

export default function InteractiveLogoShowcase() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const badgesRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.transition = "transform 120ms ease-out";
    el.style.transform = `perspective(1000px) rotateX(${-py * 16}deg) rotateY(${px * 16}deg)`;

    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${px * -14}px, ${py * -14}px, 0) rotate(${px * 25}deg)`;
    }
    if (logoRef.current) {
      logoRef.current.style.transform = `translate3d(${px * 18}px, ${py * 18}px, 35px) scale(1.04)`;
    }
    if (badgesRef.current) {
      badgesRef.current.style.transform = `translate3d(${px * 28}px, ${py * 24}px, 55px)`;
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(280px circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(185, 28, 28, 0.14), transparent 70%)`;
    }
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transition = "transform 350ms ease-out";
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
    if (ringRef.current) {
      ringRef.current.style.transform = "translate3d(0,0,0) rotate(0deg)";
    }
    if (logoRef.current) {
      logoRef.current.style.transform = "translate3d(0,0,0) scale(1)";
    }
    if (badgesRef.current) {
      badgesRef.current.style.transform = "translate3d(0,0,0)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative p-8 sm:p-10 rounded-3xl bg-white/95 border border-red-100 shadow-xl w-full max-w-sm text-center will-change-transform select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 opacity-0"
      />

      <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
        {/* Dış Teknoloji Halkası */}
        <div
          ref={ringRef}
          className="absolute inset-0 rounded-full border-2 border-dashed border-red-300/80 transition-transform duration-150 ease-out pointer-events-none"
        />

        {/* Merkez HBV YBS Logosu */}
        <div
          ref={logoRef}
          className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white p-2 shadow-lg border border-zinc-100 flex items-center justify-center transition-transform duration-150 ease-out"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="HBV YBS Topluluğu"
            className="w-full h-full object-contain rounded-full pointer-events-none"
          />
        </div>
      </div>

      {/* Derinlikte Yüzen Rozetler */}
      <div
        ref={badgesRef}
        className="mt-6 flex flex-wrap items-center justify-center gap-2 transition-transform duration-150 ease-out"
      >
        <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold shadow-xs">
          Zirveler
        </span>
        <span className="px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-semibold shadow-xs">
          Projeler
        </span>
        <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold shadow-xs">
          YBS Dergi
        </span>
        <span className="px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-semibold shadow-xs">
          Mezun Ağı
        </span>
      </div>
    </div>
  );
}
