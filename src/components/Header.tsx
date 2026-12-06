"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site-config";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/adminpanel")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Sol Üst Logo -> Anasayfa */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="HBV YBS Anasayfa"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="HBV YBS Topluluğu Logosu"
            className="w-11 h-11 rounded-full object-contain bg-white shrink-0"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-lg tracking-tight text-zinc-900 group-hover:text-red-700 transition-colors">
              HBV YBS
            </span>
            <span className="text-[11px] font-medium text-zinc-500">
              Yönetim Bilişim Sistemleri
            </span>
          </div>
        </Link>

        {/* Sağ Üst 3 Çizgili Menü Butonu */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-2.5 rounded-xl border border-zinc-200 text-zinc-800 hover:border-red-700 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
          aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Açılır Menü Paneli (Sağ Üstten Yukarıdan Aşağı) */}
      {isOpen && (
        <div className="max-w-6xl mx-auto relative">
          <nav
            aria-label="Ana Menü"
            className="absolute right-4 sm:right-6 top-2 w-64 bg-white border border-zinc-200 rounded-2xl shadow-2xl p-2 flex flex-col gap-1 z-50"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${
                    isActive
                      ? "bg-red-700 text-white shadow-sm"
                      : "text-zinc-700 hover:bg-red-50 hover:text-red-700"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-white" : "bg-red-600/40"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
