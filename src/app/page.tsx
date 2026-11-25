import Link from "next/link";
import { ArrowRight, Calendar, Users, FolderGit2, BookOpen, MapPin } from "lucide-react";
import {
  getSiteSettings,
  getEvents,
  getApprovedProjects,
  getMagazines,
  getApprovedAlumni,
} from "@/lib/queries";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, events, projects, magazines, alumni] = await Promise.all([
    getSiteSettings(),
    getEvents(),
    getApprovedProjects(),
    getMagazines(),
    getApprovedAlumni(),
  ]);

  const upcomingEvents = events.filter((e) => e.is_upcoming).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Alanı */}
      <section className="relative overflow-hidden bg-gradient-to-b from-red-50/70 via-white to-white border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-800 text-xs font-semibold tracking-wide uppercase mb-6">
            Ankara Hacı Bayram Veli Üniversitesi
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900">
            AHBV{" "}
            <span className="text-red-700">Yönetim Bilişim Sistemleri</span>{" "}
            Topluluğu
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            {settings.tagline}
          </p>

          {/* Başlık ve Sloganın Hemen Altında Sosyal Medya Çağrısı */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-sm font-medium text-zinc-500">
              Gelişmelerden haberdar olmak için bizi takip edin
            </p>
            <div className="flex items-center justify-center gap-3">
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md flex items-center justify-center transition-all"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={settings.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md flex items-center justify-center transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md flex items-center justify-center transition-all"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href={settings.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-11 h-11 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 hover:shadow-md flex items-center justify-center transition-all"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Hızlı Yönlendirme Butonları */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/faaliyetlerimiz"
              className="px-6 py-3 rounded-xl bg-red-700 text-white font-semibold text-sm hover:bg-red-800 shadow-sm hover:shadow transition-all inline-flex items-center gap-2"
            >
              <span>Faaliyetlerimizi İncele</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={settings.join_link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white border border-zinc-300 text-zinc-800 font-semibold text-sm hover:border-red-700 hover:text-red-700 transition-all"
            >
              Topluluğa Katıl
            </a>
          </div>
        </div>
      </section>

      {/* Kısa Tanıtım & Öne Çıkan Alanlar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/faaliyetlerimiz"
            className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-red-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-zinc-900">
                {events.length}
              </span>
            </div>
            <h2 className="font-bold text-zinc-900 text-lg">Etkinlikler &amp; Zirveler</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Sektör profesyonelleriyle buluşmalar, teknik atölyeler ve kariyer günleri.
            </p>
          </Link>

          <Link
            href="/projeler"
            className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-red-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-zinc-900">
                {projects.length}
              </span>
            </div>
            <h2 className="font-bold text-zinc-900 text-lg">Öğrenci Projeleri</h2>
            <p className="mt-2 text-sm text-zinc-600">
              YBS öğrencilerinin geliştirdiği yazılım ve iş analitiği projeleri.
            </p>
          </Link>

          <Link
            href="/dergi"
            className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-red-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-zinc-900">
                {magazines.length}
              </span>
            </div>
            <h2 className="font-bold text-zinc-900 text-lg">YBS Dergi</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Topluluğumuzun hazırladığı dijital dergi sayıları ve teknoloji yazıları.
            </p>
          </Link>

          <Link
            href="/mezunlar"
            className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-red-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-zinc-900">
                {alumni.length}
              </span>
            </div>
            <h2 className="font-bold text-zinc-900 text-lg">Mezun Ağımız</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Mezun olup sektöre atılan YBS öğrencilerimizle tanışın.
            </p>
          </Link>
        </div>
      </section>

      {/* Yaklaşan Etkinlikler Vitrini */}
      {upcomingEvents.length > 0 && (
        <section className="bg-zinc-50 border-t border-zinc-200 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm flex flex-col justify-between"
                >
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
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
