import PageHeader from "@/components/PageHeader";
import ProjectApplyModal from "@/components/ProjectApplyModal";
import { getApprovedProjects } from "@/lib/queries";
import { ExternalLink, User } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default async function ProjelerPage() {
  const projects = await getApprovedProjects();

  return (
    <div>
      <PageHeader
        badge="Öğrenci Vitrini"
        title="Projeler"
        description="YBS öğrencilerimizin geliştirdiği projeler ve proje sahipleri."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            Toplam <strong className="text-zinc-900">{projects.length}</strong> onaylı proje listeleniyor.
          </p>
          <ProjectApplyModal />
        </div>

        {projects.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-10 text-center text-sm text-zinc-500">
            Henüz yayınlanmış proje bulunmuyor. İlk projeyi eklemek için yukarıdaki başvuru butonunu kullanabilirsiniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:border-red-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {project.image_url && (
                    <div className="h-44 bg-zinc-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <h2 className="text-lg font-bold text-zinc-900">
                      {project.title}
                    </h2>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700">
                    <User className="w-4 h-4 text-red-700" />
                    <span>{project.owner_name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 transition-colors"
                        title="GitHub"
                      >
                        <GitHubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-red-700 text-white hover:bg-red-800 transition-colors"
                        title="Canlı Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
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
