import PageHeader from "@/components/PageHeader";
import { getEvents } from "@/lib/queries";
import { Calendar, MapPin, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FaaliyetlerimizPage() {
  const events = await getEvents();
  const upcoming = events.filter((e) => e.is_upcoming);
  const past = events.filter((e) => !e.is_upcoming);

  return (
    <div>
      <PageHeader
        badge="Etkinlikler"
        title="Faaliyetlerimiz"
        description="Yaklaşan ve geçmiş zirvelerimiz, söyleşilerimiz ve teknik atölyelerimiz."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Yaklaşan Etkinlikler */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
            Yaklaşan Etkinlikler
          </h2>

          {upcoming.length === 0 ? (
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">
              Şu anda planlanmış yaklaşan etkinlik bulunmuyor. Takipte kalın!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:border-red-300 transition-all flex flex-col"
                >
                  {ev.image_url && (
                    <div className="h-48 bg-zinc-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ev.image_url}
                        alt={ev.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-red-700">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(ev.event_date).toLocaleDateString("tr-TR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-zinc-900">
                        {ev.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="w-3.5 h-3.5 text-red-700" />
                        {ev.location}
                      </span>
                      {ev.registration_url && (
                        <a
                          href={ev.registration_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors"
                        >
                          <span>Kayıt Ol</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Geçmiş Etkinlikler */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
            Geçmiş Etkinlikler
          </h2>

          {past.length === 0 ? (
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">
              Henüz arşivlenmiş geçmiş etkinlik bulunmuyor.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm flex flex-col"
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
                  <div className="p-5 space-y-2">
                    <span className="text-xs font-medium text-zinc-500">
                      {new Date(ev.event_date).toLocaleDateString("tr-TR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <h3 className="text-base font-bold text-zinc-900">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
