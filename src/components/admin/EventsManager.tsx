"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Loader2, Calendar, Check, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { EventItem } from "@/types/database";

const EMPTY: Omit<EventItem, "id" | "created_at"> = {
  title: "", description: "", event_date: new Date().toISOString().slice(0, 16),
  location: "AHBV İİBF", image_url: "", registration_url: "", is_upcoming: true,
};

export default function EventsManager() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<EventItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("events").select("*").order("event_date", { ascending: false });
    setItems((data as EventItem[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true); setError(""); setSaved(false);
    const supabase = createClient();

    if (editing.id) {
      const { error: err } = await supabase.from("events").update({
        title: editing.title, description: editing.description, event_date: editing.event_date,
        location: editing.location, image_url: editing.image_url,
        registration_url: editing.registration_url, is_upcoming: editing.is_upcoming,
      }).eq("id", editing.id);
      if (err) setError(err.message);
      else { setSaved(true); setEditing(null); fetchEvents(); }
    } else {
      const { error: err } = await supabase.from("events").insert({
        title: editing.title, description: editing.description, event_date: editing.event_date,
        location: editing.location, image_url: editing.image_url,
        registration_url: editing.registration_url, is_upcoming: editing.is_upcoming,
      });
      if (err) setError(err.message);
      else { setSaved(true); setEditing(null); fetchEvents(); }
    }
    setSaving(false);
  }

  async function deleteEvent(id: string) {
    if (!confirm("Bu etkinlik silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("events").delete().eq("id", id);
    setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-red-700" />
            Faaliyetlerimiz
          </h2>
          <p className="text-sm text-zinc-500 mt-1">Yaklaşan ve geçmiş etkinlikleri ekleyin veya düzenleyin.</p>
        </div>
        <button type="button" onClick={() => { setEditing(EMPTY); setError(""); setSaved(false); }}
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 inline-flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" />Etkinlik Ekle
        </button>
      </div>

      {/* Form */}
      {editing !== null && (
        <form onSubmit={handleSave} className="bg-white border border-red-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="font-bold text-zinc-900">{editing.id ? "Etkinliği Düzenle" : "Yeni Etkinlik"}</h3>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Başlık *</label>
            <input type="text" required value={editing.title || ""} onChange={e => setEditing(p => ({ ...p, title: e.target.value }))}
              placeholder="Etkinlik adı" className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Açıklama</label>
            <textarea rows={3} value={editing.description || ""} onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Tarih & Saat *</label>
              <input type="datetime-local" required value={editing.event_date ? editing.event_date.slice(0, 16) : ""}
                onChange={e => setEditing(p => ({ ...p, event_date: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Konum</label>
              <input type="text" value={editing.location || ""} onChange={e => setEditing(p => ({ ...p, location: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Görsel URL</label>
              <input type="url" value={editing.image_url || ""} onChange={e => setEditing(p => ({ ...p, image_url: e.target.value }))}
                placeholder="https://..." className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Kayıt / Başvuru Linki</label>
              <input type="url" value={editing.registration_url || ""} onChange={e => setEditing(p => ({ ...p, registration_url: e.target.value }))}
                placeholder="https://..." className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={editing.is_upcoming ?? true} onChange={e => setEditing(p => ({ ...p, is_upcoming: e.target.checked }))}
              className="accent-red-700 w-4 h-4" />
            <span className="text-sm font-medium text-zinc-800">Yaklaşan Etkinlik (işaretli = yaklaşan, işaretsiz = geçmiş)</span>
          </label>

          {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
          {saved && <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">✓ Etkinlik kaydedildi.</p>}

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
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">Henüz etkinlik eklenmedi.</div>
      ) : (
        <div className="space-y-3">
          {items.map(ev => (
            <div key={ev.id} className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${ev.is_upcoming ? "bg-red-100 text-red-800" : "bg-zinc-100 text-zinc-600"}`}>
                    {ev.is_upcoming ? "Yaklaşan" : "Geçmiş"}
                  </span>
                  <h3 className="font-bold text-zinc-900">{ev.title}</h3>
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {new Date(ev.event_date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })} — {ev.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => { setEditing(ev); setError(""); setSaved(false); }}
                  className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 cursor-pointer"><Pencil className="w-4 h-4" /></button>
                <button type="button" onClick={() => deleteEvent(ev.id)} disabled={actionId === ev.id}
                  className="p-2 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 cursor-pointer">
                  {actionId === ev.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
