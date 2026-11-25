"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { X, ExternalLink } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { BannerPopup } from "@/types/database";

export default function BannerModal() {
  const pathname = usePathname();
  const [banner, setBanner] = useState<BannerPopup | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/adminpanel")) return;
    if (!isSupabaseConfigured()) return;

    const dismissed = sessionStorage.getItem("ahbv_banner_dismissed");
    if (dismissed === "1") return;

    const supabase = createClient();
    supabase
      .from("banner_popup")
      .select("*")
      .eq("id", 1)
      .single()
      .then(({ data }) => {
        if (data && data.is_active && (data.image_url || data.title)) {
          setBanner(data as BannerPopup);
          setVisible(true);
        }
      });
  }, [pathname]);

  function handleClose() {
    setVisible(false);
    sessionStorage.setItem("ahbv_banner_dismissed", "1");
  }

  if (!visible || !banner || pathname?.startsWith("/adminpanel")) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Duyuru Afişi"
    >
      <div className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Sağ Üst Çarpı Butonu */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Afişi Kapat"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 text-zinc-800 hover:bg-red-700 hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {banner.image_url && (
          <div className="w-full max-h-80 overflow-hidden bg-zinc-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner.image_url}
              alt={banner.title || "AHBV YBS Duyuru Afişi"}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {(banner.title || banner.description || banner.link_url) && (
          <div className="p-6 space-y-3 text-center">
            {banner.title && (
              <h2 className="text-xl font-bold text-zinc-900">{banner.title}</h2>
            )}
            {banner.description && (
              <p className="text-sm text-zinc-600 leading-relaxed">
                {banner.description}
              </p>
            )}
            {banner.link_url && (
              <div className="pt-2">
                <a
                  href={banner.link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 transition-colors"
                >
                  <span>{banner.link_text || "Detayları İncele"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
