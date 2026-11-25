"use client";

import { useState, useEffect, useCallback } from "react";
import { Check, X, Trash2, Loader2, UserCheck, Mail, Building2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AlumniItem } from "@/types/database";
import { LinkedInIcon, GitHubIcon } from "@/components/SocialIcons";

type Filter = "pending" | "approved" | "rejected";

export default function AlumniManager() {
  const [items, setItems] = useState<AlumniItem[]>([]);
  const [filter, setFilter] = useState<Filter>("pending");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchAlumni = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("alumni").select("*")
      .eq("status", filter).order("created_at", { ascending: false });
    setItems((data as AlumniItem[]) || []);
    setLoading(false);
  }, [filter]);

  useEffect(() => { fetchAlumni(); }, [fetchAlumni]);

  async function updateStatus(id: string, status: "approved" | "rejected") {
    setActionId(id);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.from("alumni").update({ status }).eq("id", id);
    if (err) setError(err.message);
    else setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  async function deleteItem(id: string) {
    if (!confirm("Bu mezun kaydı kalıcı olarak silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("alumni").delete().eq("id", id);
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
          <UserCheck className="w-6 h-6 text-red-700" />
          Mezun Başvuruları
        </h2>
        <p className="text-sm text-zinc-500 mt-1">Mezun başvurularını onaylayın veya reddedin.</p>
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
          Bu kategoride mezun başvurusu bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(person => (
            <div key={person.id} className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row gap-5">
              <div className="w-14 h-14 rounded-full bg-red-50 border-2 border-red-200 overflow-hidden flex items-center justify-center text-red-700 font-bold text-xl shrink-0">
                {person.photo_url ? <img src={person.photo_url} alt={person.full_name} className="w-full h-full object-cover" /> : person.full_name.charAt(0)}
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-zinc-900">{person.full_name}</h3>
                    <div className="flex flex-wrap gap-3 mt-1 text-xs text-zinc-600">
                      <span className="inline-flex items-center gap-1"><Building2 className="w-3.5 h-3.5 text-red-700" />{person.company}</span>
                      {person.position && <span className="text-zinc-500">— {person.position}</span>}
                      {person.graduation_year && <span className="text-zinc-400">({person.graduation_year})</span>}
                    </div>
                    <div className="flex gap-3 mt-1.5">
                      {person.email && <a href={`mailto:${person.email}`} className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-700"><Mail className="w-3.5 h-3.5" />{person.email}</a>}
                      {person.linkedin_url && <a href={person.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-700"><LinkedInIcon className="w-3.5 h-3.5" />LinkedIn</a>}
                      {person.github_url && <a href={person.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-700"><GitHubIcon className="w-3.5 h-3.5" />GitHub</a>}
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-400">{new Date(person.created_at).toLocaleDateString("tr-TR")}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start">
                {filter === "pending" && (
                  <>
                    <button type="button" onClick={() => updateStatus(person.id, "approved")} disabled={actionId === person.id}
                      className="px-3.5 py-2 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 disabled:opacity-60 inline-flex items-center gap-1.5 cursor-pointer">
                      {actionId === person.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                      Onayla
                    </button>
                    <button type="button" onClick={() => updateStatus(person.id, "rejected")} disabled={actionId === person.id}
                      className="px-3.5 py-2 rounded-xl bg-zinc-200 text-zinc-700 text-xs font-semibold hover:bg-red-100 hover:text-red-700 disabled:opacity-60 inline-flex items-center gap-1.5 cursor-pointer">
                      <X className="w-3.5 h-3.5" /> Reddet
                    </button>
                  </>
                )}
                <button type="button" onClick={() => deleteItem(person.id)} disabled={actionId === person.id}
                  className="p-2 rounded-lg text-zinc-400 hover:text-red-700 hover:bg-red-50 cursor-pointer">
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
