import PageHeader from "@/components/PageHeader";
import { getMagazines } from "@/lib/queries";
import { BookOpen, FileText, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DergiPage() {
  const magazines = await getMagazines();

  return (
    <div>
      <PageHeader
        badge="Yayınlar"
        title="AHBV YBS Dergi"
        description="Topluluğumuz tarafından hazırlanan dergi sayılarına tıklayarak doğrudan PDF formatında okuyabilirsiniz."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        {magazines.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-10 text-center text-sm text-zinc-500">
            Henüz yayınlanmış dergi sayısı bulunmuyor.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {magazines.map((issue) => (
              <a
                key={issue.id}
                href={`/dergi/${issue.slug}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:border-red-500 hover:shadow-lg transition-all flex flex-col"
              >
                {issue.cover_url ? (
                  <div className="h-56 bg-zinc-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={issue.cover_url}
                      alt={issue.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-44 bg-gradient-to-br from-red-700 to-red-900 text-white flex flex-col items-center justify-center p-6">
                    <BookOpen className="w-10 h-10 mb-2 opacity-90" />
                    <span className="text-2xl font-extrabold tracking-tight">
                      {issue.issue_number}. Sayı
                    </span>
                  </div>
                )}

                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-red-700 uppercase">
                      {issue.issue_number}. Sayı
                    </span>
                    <h2 className="text-lg font-bold text-zinc-900 group-hover:text-red-700 transition-colors">
                      {issue.title}
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      {new Date(issue.published_at).toLocaleDateString("tr-TR", {
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <FileText className="w-4 h-4" />
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
