import PageHeader from "@/components/PageHeader";
import AlumniApplyModal from "@/components/AlumniApplyModal";
import { getApprovedAlumni } from "@/lib/queries";
import { Building2, GraduationCap, Mail, User } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default async function MezunlarPage() {
  const alumni = await getApprovedAlumni();

  return (
    <div>
      <PageHeader
        badge="Mezun Ağı"
        title="Mezun olup sektöre atılan YBS öğrencilerimiz"
        description="AHBV Yönetim Bilişim Sistemleri mezunu profesyonellerimiz ve kariyer yolculukları."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            Toplam <strong className="text-zinc-900">{alumni.length}</strong> mezunumuz listeleniyor.
          </p>
          <AlumniApplyModal />
        </div>

        {alumni.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-10 text-center text-sm text-zinc-500">
            Henüz yayınlanmış mezun profili bulunmuyor. Mezun olduysanız yukarıdaki butonla başvurabilirsiniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumni.map((person) => (
              <div
                key={person.id}
                className="group relative bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:border-red-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Hoverda Üstte Beliren Kırmızı Çizgi */}
                <div className="h-1 w-full bg-transparent group-hover:bg-red-700 transition-colors duration-300" />

                <div className="p-7 text-center space-y-4">
                  {/* Avatar + Mezuniyet Rozeti */}
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="w-24 h-24 rounded-full bg-red-50 border-2 border-red-200 group-hover:border-red-600 overflow-hidden flex items-center justify-center transition-colors">
                      {person.photo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={person.photo_url}
                          alt={person.full_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-red-700" />
                      )}
                    </div>
                    <span
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-red-700 text-white border-2 border-white flex items-center justify-center shadow-sm"
                      title="YBS Mezunu"
                    >
                      <GraduationCap className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-zinc-900">
                      {person.full_name}
                    </h2>
                    <div className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm text-zinc-600">
                      <Building2 className="w-4 h-4 text-red-700 shrink-0" />
                      <span>{person.company}</span>
                    </div>
                  </div>
                </div>

                {/* Hoverda Beliren Alt Bilgi Bandı */}
                <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between gap-2 opacity-80 group-hover:opacity-100 group-hover:bg-red-50/60 transition-all">
                  <span className="text-xs font-semibold text-red-700 truncate">
                    {person.position || "YBS Mezunu"}
                    {person.graduation_year ? ` • ${person.graduation_year}` : ""}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    {person.email && (
                      <a
                        href={`mailto:${person.email}`}
                        title={person.email}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-white transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                    {person.linkedin_url && (
                      <a
                        href={person.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="LinkedIn"
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-white transition-colors"
                      >
                        <LinkedInIcon className="w-4 h-4" />
                      </a>
                    )}
                    {person.github_url && (
                      <a
                        href={person.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-white transition-colors"
                      >
                        <GitHubIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
