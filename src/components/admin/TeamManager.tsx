"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Loader2, Users, Check, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { TeamMember } from "@/types/database";
import CommitteesManager from "@/components/admin/CommitteesManager";

const EMPTY: Omit<TeamMember, "id" | "created_at"> = {
  full_name: "", role: "", committee: "Yönetim Kurulu", photo_url: "", linkedin_url: "", sort_order: 0,
};

export default function TeamManager() {
  const [items, setItems] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<TeamMember> | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const fetchTeam = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("team_members").select("*")
      .order("sort_order", { ascending: true }).order("created_at", { ascending: true });
    setItems((data as TeamMember[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchTeam(); }, [fetchTeam]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true); setError(""); setSaved(false);
    const supabase = createClient();
    const payload = {
      full_name: editing.full_name, role: editing.role, committee: editing.committee,
      photo_url: editing.photo_url, linkedin_url: editing.linkedin_url, sort_order: editing.sort_order ?? 0,
    };

    if (editing.id) {
      const { error: err } = await supabase.from("team_members").update(payload).eq("id", editing.id);
      if (err) setError(err.message);
      else { setSaved(true); setEditing(null); fetchTeam(); }
    } else {
      const { error: err } = await supabase.from("team_members").insert(payload);
      if (err) setError(err.message);
      else { setSaved(true); setEditing(null); fetchTeam(); }
    }
    setSaving(false);
  }

  async function deleteMember(id: string) {
    if (!confirm("Bu ekip üyesi silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("team_members").delete().eq("id", id);
    setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  const grouped = items.reduce<Record<string, TeamMember[]>>((acc, m) => {
    const key = m.committee || "Yönetim Kurulu";
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-red-700" />
            Biz Kimiz &amp; Ekip
          </h2>
          <p className="text-sm text-zinc-500 mt-1">Yönetim kurulu ve komite üyelerini düzenleyin.</p>
        </div>
        <button type="button" onClick={() => { setEditing({ ...EMPTY }); setError(""); setSaved(false); }}
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 inline-flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" />Üye Ekle
        </button>
      </div>

      {/* Form */}
      {editing !== null && (
        <form onSubmit={handleSave} className="bg-white border border-red-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="font-bold text-zinc-900">{editing.id ? "Üyeyi Düzenle" : "Yeni Ekip Üyesi"}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Ad Soyad *</label>
              <input type="text" required value={editing.full_name || ""} onChange={e => setEditing(p => ({ ...p, full_name: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Unvan / Rol *</label>
              <input type="text" required value={editing.role || ""} onChange={e => setEditing(p => ({ ...p, role: e.target.value }))}
                placeholder="Örn: Başkan, Tasarım Direktörü"
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Komite *</label>
              <input type="text" required value={editing.committee || ""} onChange={e => setEditing(p => ({ ...p, committee: e.target.value }))}
                placeholder="Örn: Yönetim Kurulu, Yazılım, Tasarım"
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Sıra (Küçük = Üstte)</label>
              <input type="number" value={editing.sort_order ?? 0} onChange={e => setEditing(p => ({ ...p, sort_order: Number(e.target.value) }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Fotoğraf URL</label>
              <input type="url" value={editing.photo_url || ""} onChange={e => setEditing(p => ({ ...p, photo_url: e.target.value }))}
                placeholder="https://..." className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">LinkedIn URL</label>
              <input type="url" value={editing.linkedin_url || ""} onChange={e => setEditing(p => ({ ...p, linkedin_url: e.target.value }))}
                placeholder="https://linkedin.com/in/..." className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
          {saved && <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">✓ Üye kaydedildi.</p>}

          <div className="flex gap-2">
            <button type="submit" disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer">
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Kaydediliyor...</> : <><Check className="w-4 h-4" />Kaydet</>}
            </button>
            <button type="button" onClick={() => setEditing(null)}
              className="px-5 py-2.5 rounded-xl bg-zinc-100 text-zinc-700 text-sm font-semibold hover:bg-zinc-200 inline-flex items-center gap-2 cursor-pointer">
              <X className="w-4 h-4" />İptal
            </button>
          </div>
        </form>
      )}

      {/* Liste */}
      {loading ? (
        <div className="p-8 text-center text-sm text-zinc-500">Yükleniyor...</div>
      ) : items.length === 0 ? (
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">Henüz ekip üyesi eklenmedi.</div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([committee, list]) => (
            <div key={committee}>
              <h3 className="text-sm font-bold text-red-800 uppercase tracking-wide mb-3 border-b border-red-100 pb-1">{committee}</h3>
              <div className="space-y-2">
                {list.map(member => (
                  <div key={member.id} className="bg-white border border-zinc-200 rounded-xl p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-red-50 border border-red-200 overflow-hidden flex items-center justify-center text-red-700 font-bold text-sm shrink-0">
                        {member.photo_url ? <img src={member.photo_url} alt={member.full_name} className="w-full h-full object-cover" /> : member.full_name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-semibold text-zinc-900 text-sm">{member.full_name}</span>
                        <span className="text-xs text-zinc-500 ml-2">— {member.role}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => { setEditing(member); setError(""); setSaved(false); }}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"><Pencil className="w-4 h-4" /></button>
                      <button type="button" onClick={() => deleteMember(member.id)} disabled={actionId === member.id}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-700 hover:bg-red-50 cursor-pointer">
                        {actionId === member.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <hr className="border-zinc-200 my-8" />
      <CommitteesManager />
    </div>
  );
}
