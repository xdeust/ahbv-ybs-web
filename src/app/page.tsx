import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Users,
  FolderGit2,
  BookOpen,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  getSiteSettings,
  getEvents,
  getApprovedProjects,
  getMagazines,
  getApprovedAlumni,
  getCommittees,
} from "@/lib/queries";
import { getCommitteeIcon } from "@/lib/committee-icons";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import HeroBackground from "@/components/effects/HeroBackground";
import RotatingWord from "@/components/effects/RotatingWord";
import TiltCard from "@/components/effects/TiltCard";
import ScrollReveal from "@/components/effects/ScrollReveal";
import CountUpNumber from "@/components/effects/CountUpNumber";
import InteractiveLogoShowcase from "@/components/effects/InteractiveLogoShowcase";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, events, projects, magazines, alumni, committees] = await Promise.all([
    getSiteSettings(),
    getEvents(),
    getApprovedProjects(),
    getMagazines(),
    getApprovedAlumni(),
    getCommittees(),
  ]);

  const upcomingEvents = events.filter((e) => e.is_upcoming).slice(0, 3);

  const summaryCards = [
    {
      href: "/faaliyetlerimiz",
      icon: Calendar,
      count: events.length,
      title: "Etkinlikler & Zirveler",
      desc: "Sektör profesyonelleriyle buluşmalar, teknik atölyeler ve kariyer günleri.",
    },
    {
      href: "/projeler",
      icon: FolderGit2,
      count: projects.length,
      title: "Öğrenci Projeleri",
      desc: "YBS öğrencilerinin geliştirdiği yazılım ve iş analitiği projeleri.",
    },
    {
      href: "/dergi",
      icon: BookOpen,
      count: magazines.length,
      title: "YBS Dergi",
      desc: "Topluluğumuzun hazırladığı dijital dergi sayıları ve teknoloji yazıları.",
    },
    {
      href: "/mezunlar",
      icon: Users,
      count: alumni.length,
      title: "Mezun Ağımız",
      desc: "Mezun olup sektöre atılan YBS öğrencilerimizle tanışın.",
    },
  ];

  return (
    <div className="home-playground flex flex-col">
      {/* Hero Alanı */}
      <section className="home-playground-hero relative touch-pan-y touch-pinch-zoom overflow-hidden bg-gradient-to-b from-red-50/60 via-white to-white border-b border-zinc-100">
        <HeroBackground />

        <div className="relative z-10 max-w-6xl mx-auto mb-48 px-4 pt-16 sm:px-6 sm:pt-24 lg:mb-0 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Sol Sütun */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-800 text-xs font-semibold tracking-wide uppercase mb-5">
                Ankara Hacı Bayram Veli Üniversitesi
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
                HBV{" "}
                <span className="text-red-700">Yönetim Bilişim Sistemleri</span>{" "}
                Topluluğu
              </h1>

              <p data-laptop-tagline className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {settings.tagline}
              </p>

              {/* #7 Değişen / Daktilo Efektli Odak Alanı */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm sm:text-base text-zinc-500">
                <span>Odak Alanımız:</span>
                <RotatingWord />
              </div>

              {/* Başlık ve Sloganın Hemen Altında Sosyal Medya Çağrısı */}
              <div className="mt-7 flex flex-col items-center lg:items-start gap-3">
                <p className="text-sm font-medium text-zinc-500">
                  Gelişmelerden haberdar olmak için bizi takip edin
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-xl bg-white/90 border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={settings.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-11 h-11 rounded-xl bg-white/90 border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-xl bg-white/90 border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center transition-all"
                  >
                    <LinkedInIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Hızlı Yönlendirme Butonları */}
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/faaliyetlerimiz"
                  className="px-6 py-3 rounded-xl bg-red-700 text-white font-semibold text-sm hover:bg-red-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                >
                  <span>Faaliyetlerimizi İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={settings.join_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-white/90 border border-zinc-300 text-zinc-800 font-semibold text-sm hover:border-red-700 hover:text-red-700 hover:-translate-y-0.5 transition-all"
                >
                  Topluluğa Katıl
                </a>
              </div>
            </div>

            {/* Sağ Sütun: Çok Katmanlı 3D Fare Paralakslı Logo Vitrini */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <InteractiveLogoShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Kısa Tanıtım & Sayılar (#3 3D Tilt, #4 Scroll Reveal, #5 Count-Up) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.href} delay={idx * 90}>
                <TiltCard className="h-full rounded-2xl border border-zinc-200 bg-white hover:border-red-300 hover:shadow-lg transition-colors">
                  <Link href={card.href} className="block p-6 h-full group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-extrabold text-zinc-900">
                        <CountUpNumber target={card.count} />
                      </span>
                    </div>
                    <h2 className="font-bold text-zinc-900 text-lg">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-600">{card.desc}</p>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Komitelerimiz & Çalışma Alanlarımız (Bento Grid) */}
      <section className="bg-zinc-50 border-t border-zinc-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  Neler Yapıyoruz?
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mt-1">
                  Komitelerimiz &amp; Çalışma Alanlarımız
                </h2>
              </div>
              <Link
                href="/biz-kimiz"
                className="text-sm font-semibold text-red-700 hover:text-red-800 inline-flex items-center gap-1"
              >
                Ekibimizi Tanıyın <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {committees.map((item, idx) => {
              const Icon = getCommitteeIcon(item.icon_name);
              return (
                <ScrollReveal key={item.id} delay={idx * 90}>
                  <TiltCard className="h-full bg-white border border-zinc-200 rounded-2xl p-7 hover:border-red-300 hover:shadow-md transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      {item.tag && (
                        <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-semibold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-zinc-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Yaklaşan Etkinlikler Vitrini */}
      {upcomingEvents.length > 0 && (
        <section className="bg-white border-t border-zinc-200 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-zinc-900">
                    Yaklaşan Etkinlikler
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    Topluluğumuzun sıradaki etkinliklerini kaçırmayın.
                  </p>
                </div>
                <Link
                  href="/faaliyetlerimiz"
                  className="text-sm font-semibold text-red-700 hover:text-red-800 inline-flex items-center gap-1"
                >
                  Tümünü Gör <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map((ev, idx) => (
                <ScrollReveal key={ev.id} delay={idx * 100}>
                  <TiltCard className="h-full bg-white rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between">
                    {ev.image_url && (
                      <div className="h-44 bg-zinc-100 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ev.image_url}
                          alt={ev.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 text-[11px] font-semibold mb-2">
                          {new Date(ev.event_date).toLocaleDateString("tr-TR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                        <h3 className="font-bold text-zinc-900 text-lg">
                          {ev.title}
                        </h3>
                        <p className="text-sm text-zinc-600 mt-1.5 line-clamp-3">
                          {ev.description}
                        </p>
                      </div>
                      <div className="pt-2 flex items-center justify-between text-xs text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-red-700" />
                          {ev.location}
                        </span>
                        {ev.registration_url && (
                          <a
                            href={ev.registration_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-red-700 hover:underline"
                          >
                            Kayıt Ol →
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer Öncesi Güçlü Katılım Çağrısı (CTA Banner) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 w-full">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-800 to-[#3a0b0b] text-white p-8 sm:p-12 shadow-xl">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  HBV YBS Ailesine Katılmaya Hazır Mısın?
                </h2>
                <p className="text-sm sm:text-base text-red-100 leading-relaxed">
                  Komitelerimizde aktif görev al, projelerde yerini kap ve sektör profesyonelleriyle güçlü bir network kur.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={settings.join_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white text-red-800 font-bold text-sm hover:bg-red-50 shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <span>Hemen Başvur</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/iletisim"
                  className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-all"
                >
                  İletişime Geç
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
