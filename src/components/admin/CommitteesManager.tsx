"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Loader2, Check, X, Layers } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CommitteeCard } from "@/types/database";
import { COMMITTEE_ICONS, getCommitteeIcon } from "@/lib/committee-icons";

const EMPTY: Omit<CommitteeCard, "id" | "created_at"> = {
  title: "",
  description: "",
  tag: "",
  icon_name: "code",
  sort_order: 1,
};

export default function CommitteesManager() {
  const [items, setItems] = useState<CommitteeCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<CommitteeCard> | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const fetchCommittees = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("committees")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (err) setError(err.message);
    setItems((data as CommitteeCard[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchCommittees();
  }, [fetchCommittees]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError("");
    setSaved(false);
    const supabase = createClient();
    const payload = {
      title: editing.title,
      description: editing.description || "",
      tag: editing.tag || "",
      icon_name: editing.icon_name || "code",
      sort_order: editing.sort_order ?? 0,
    };

    if (editing.id) {
      const { error: err } = await supabase
        .from("committees")
        .update(payload)
        .eq("id", editing.id);
      if (err) setError(err.message);
      else {
        setSaved(true);
        setEditing(null);
        fetchCommittees();
      }
    } else {
      const { error: err } = await supabase.from("committees").insert(payload);
      if (err) setError(err.message);
      else {
        setSaved(true);
        setEditing(null);
        fetchCommittees();
      }
    }
    setSaving(false);
  }

  async function deleteCommittee(id: string) {
    if (!confirm("Bu komite kartı silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("committees").delete().eq("id", id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    setActionId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-red-700" />
            Anasayfa Komite Kartları
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Anasayfadaki &quot;Komitelerimiz &amp; Çalışma Alanlarımız&quot; kartlarını buradan düzenleyin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing({ ...EMPTY, sort_order: items.length + 1 });
            setError("");
            setSaved(false);
          }}
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Komite Ekle
        </button>
      </div>

      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-red-200 rounded-2xl p-6 space-y-4 shadow-sm"
        >
          <h4 className="font-bold text-zinc-900">
            {editing.id ? "Komiteyi Düzenle" : "Yeni Komite Kartı"}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Komite Adı *
              </label>
              <input
                type="text"
                required
                value={editing.title || ""}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="Örn: Sponsor Takımı"
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Sağ Üst Etiket
              </label>
              <input
                type="text"
                value={editing.tag || ""}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, tag: e.target.value }))
                }
                placeholder="Örn: Sponsorluk"
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Açıklama
              </label>
              <textarea
                rows={2}
                value={editing.description || ""}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Komitenin görev tanımı..."
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Sıra
              </label>
              <input
                type="number"
                value={editing.sort_order ?? 0}
                onChange={(e) =>
                  setEditing((p) => ({
                    ...p,
                    sort_order: Number(e.target.value),
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
          </div>

          {/* 24 İkonluk Görsel Seçici */}
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-2">
              İkon Seç (24 Çeşit)
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {COMMITTEE_ICONS.map((item) => {
                const Icon = item.icon;
                const selected = (editing.icon_name || "code") === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setEditing((p) => ({ ...p, icon_name: item.key }))
                    }
                    title={item.label}
                    className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      selected
                        ? "border-red-700 bg-red-50 text-red-700 ring-2 ring-red-600/30"
                        : "border-zinc-200 text-zinc-600 hover:border-red-300 hover:text-red-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[10px] font-medium truncate w-full text-center">
                      {item.label.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </p>
          )}
          {saved && (
            <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">
              ✓ Komite kartı kaydedildi.
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Kaydediliyor...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Kaydet
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-5 py-2.5 rounded-xl bg-zinc-100 text-zinc-700 text-sm font-semibold hover:bg-zinc-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
              İptal
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-6 text-center text-sm text-zinc-500">Yükleniyor...</div>
      ) : items.length === 0 ? (
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center text-sm text-zinc-500">
          Henüz komite kartı eklenmedi.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((item) => {
            const Icon = getCommitteeIcon(item.icon_name);
            return (
              <div
                key={item.id}
                className="bg-white border border-zinc-200 rounded-xl p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-zinc-900 text-sm">
                        {item.title}
                      </span>
                      {item.tag && (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600 text-[10px] font-semibold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(item);
                      setError("");
                      setSaved(false);
                    }}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCommittee(item.id)}
                    disabled={actionId === item.id}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    {actionId === item.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
