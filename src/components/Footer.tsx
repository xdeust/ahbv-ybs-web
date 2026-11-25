"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-config";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./SocialIcons";

const QUICK_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Faaliyetlerimiz", href: "/faaliyetlerimiz" },
  { label: "Biz Kimiz", href: "/biz-kimiz" },
  { label: "Projeler", href: "/projeler" },
  { label: "Mezunlar", href: "/mezunlar" },
  { label: "Dergi", href: "/dergi" },
  { label: "İletişim", href: "/iletisim" },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/adminpanel")) {
    return null;
  }

  return (
    <footer className="bg-[#140B0B] text-zinc-300 border-t border-red-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Sol Sütun */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              {DEFAULT_SITE_SETTINGS.communityName}
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              {DEFAULT_SITE_SETTINGS.tagline}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={DEFAULT_SITE_SETTINGS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={DEFAULT_SITE_SETTINGS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href={DEFAULT_SITE_SETTINGS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={DEFAULT_SITE_SETTINGS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Orta Sütun: Hızlı Erişim */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Hızlı Erişim
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-[2px] bg-red-600 group-hover:bg-red-400 transition-colors" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sağ Sütun: İletişim */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              İletişim
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-zinc-200">Adres:</p>
                <p className="text-zinc-400">{DEFAULT_SITE_SETTINGS.address}</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-200">Email:</p>
                <a
                  href={`mailto:${DEFAULT_SITE_SETTINGS.email}`}
                  className="text-zinc-400 hover:text-red-400 transition-colors"
                >
                  {DEFAULT_SITE_SETTINGS.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* En Alt Telif & Gizlilik Bandı */}
        <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 {DEFAULT_SITE_SETTINGS.fullTitle}.</p>
          <Link
            href="/gizlilik-politikasi"
            className="hover:text-zinc-300 transition-colors"
          >
            Gizlilik Politikası
          </Link>
        </div>
      </div>
    </footer>
  );
}
