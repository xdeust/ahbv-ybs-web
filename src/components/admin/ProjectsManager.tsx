"use client";

import { useState, useEffect, useCallback } from "react";
import { Check, X, Trash2, Loader2, FolderGit2, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ProjectItem } from "@/types/database";
import { GitHubIcon } from "@/components/SocialIcons";

type Filter = "pending" | "approved" | "rejected";

export default function ProjectsManager() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [filter, setFilter] = useState<Filter>("pending");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("projects").select("*")
      .eq("status", filter).order("created_at", { ascending: false });
    setItems((data as ProjectItem[]) || []);
    setLoading(false);
  }, [filter]);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  async function updateStatus(id: string, status: "approved" | "rejected") {
    setActionId(id);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.from("projects").update({ status }).eq("id", id);
    if (err) setError(err.message);
    else setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  async function deleteItem(id: string) {
    if (!confirm("Bu proje kaydı kalıcı olarak silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("projects").delete().eq("id", id);
    setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  const FILTERS: { key: Filter; label: string; color: string }[] = [
    { key: "pending", label: "Bekleyenler", color: "bg-amber-100 text-amber-800" },
    { key: "approved", label: "Onaylananlar", color: "bg-green-100 text-green-800" },
    { key: "rejected", label: "Reddedilenler", color: "bg-red-100 text-red-800" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
          <FolderGit2 className="w-6 h-6 text-red-700" />
          Proje Başvuruları
        </h2>
        <p className="text-sm text-zinc-500 mt-1">Proje başvurularını onaylayın veya reddedin.</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button key={f.key} type="button" onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${filter === f.key ? f.color + " ring-2 ring-offset-1 ring-current" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"}`}>
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}

      {loading ? (
        <div className="p-8 text-center text-sm text-zinc-500">Yükleniyor...</div>
      ) : items.length === 0 ? (
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">
          Bu kategoride proje başvurusu bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(project => (
            <div key={project.id} className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="font-bold text-zinc-900 text-lg">{project.title}</h3>
                  <p className="text-xs font-semibold text-red-700 mt-0.5">{project.owner_name}{project.owner_email ? ` — ${project.owner_email}` : ""}</p>
                  <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{project.description}</p>
                  <div className="flex gap-3 mt-2">
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-700">
                        <GitHubIcon className="w-3.5 h-3.5" />GitHub
                      </a>
                    )}
                    {project.demo_url && (
                      <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-700">
                        <ExternalLink className="w-3.5 h-3.5" />Demo
                      </a>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-zinc-400 shrink-0">{new Date(project.created_at).toLocaleDateString("tr-TR")}</span>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-zinc-100">
                {filter === "pending" && (
                  <>
                    <button type="button" onClick={() => updateStatus(project.id, "approved")} disabled={actionId === project.id}
                      className="px-3.5 py-2 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 disabled:opacity-60 inline-flex items-center gap-1.5 cursor-pointer">
                      {actionId === project.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                      Onayla
                    </button>
                    <button type="button" onClick={() => updateStatus(project.id, "rejected")} disabled={actionId === project.id}
                      className="px-3.5 py-2 rounded-xl bg-zinc-200 text-zinc-700 text-xs font-semibold hover:bg-red-100 hover:text-red-700 disabled:opacity-60 inline-flex items-center gap-1.5 cursor-pointer">
                      <X className="w-3.5 h-3.5" />Reddet
                    </button>
                  </>
                )}
                <button type="button" onClick={() => deleteItem(project.id)} disabled={actionId === project.id}
                  className="p-2 rounded-lg text-zinc-400 hover:text-red-700 hover:bg-red-50 cursor-pointer ml-auto">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
