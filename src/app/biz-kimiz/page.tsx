import PageHeader from "@/components/PageHeader";
import { getSiteSettings, getTeamMembers } from "@/lib/queries";
import { LinkedInIcon } from "@/components/SocialIcons";
import { Users, Target, Compass, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function BizKimizPage() {
  const [settings, members] = await Promise.all([
    getSiteSettings(),
    getTeamMembers(),
  ]);

  const grouped = members.reduce<Record<string, typeof members>>((acc, m) => {
    const key = m.committee || "Yönetim Kurulu";
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  return (
    <div>
      <PageHeader
        badge="Topluluğumuz"
        title="Biz Kimiz?"
        description="AHBV Üniversitesi Yönetim Bilişim Sistemleri Topluluğu olarak vizyonumuz, misyonumuz ve ekibimiz."
      />

      {/* Hikaye, Vizyon, Misyon */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-zinc-900">Hikayemiz</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.about_story}
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-zinc-900">Vizyonumuz</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.about_vision}
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-zinc-900">Misyonumuz</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.about_mission}
            </p>
          </div>
        </div>
      </section>

      {/* Yönetim Kurulu ve Komiteler */}
      <section className="bg-zinc-50 border-t border-zinc-200 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-red-700" />
              Yönetim Kurulu &amp; Komiteler
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Topluluğumuza yön veren ekip arkadaşlarımız.
            </p>
          </div>

          {Object.keys(grouped).length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">
              Henüz ekip üyesi eklenmedi. Yönetim panelinden ekip üyeleri eklenebilir.
            </div>
          ) : (
            <div className="space-y-10">
              {Object.entries(grouped).map(([committee, list]) => (
                <div key={committee} className="space-y-4">
                  <h3 className="text-lg font-bold text-red-800 border-b border-red-200 pb-2">
                    {committee}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {list.map((member) => (
                      <div
                        key={member.id}
                        className="bg-white border border-zinc-200 rounded-2xl p-5 text-center shadow-sm hover:border-red-300 transition-all space-y-3"
                      >
                        <div className="w-20 h-20 rounded-full mx-auto bg-red-50 border-2 border-red-200 overflow-hidden flex items-center justify-center text-red-700 font-bold text-xl">
                          {member.photo_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={member.photo_url}
                              alt={member.full_name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            member.full_name.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-zinc-900">
                            {member.full_name}
                          </h4>
                          <p className="text-xs font-medium text-red-700 mt-0.5">
                            {member.role}
                          </p>
                        </div>
                        {member.linkedin_url && (
                          <a
                            href={member.linkedin_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-red-700 transition-colors"
                          >
                            <LinkedInIcon className="w-4 h-4" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
