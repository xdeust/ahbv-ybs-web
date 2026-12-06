"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Loader2, BookOpen, Check, X, FileText, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { MagazineIssue } from "@/types/database";

const EMPTY: Omit<MagazineIssue, "id" | "created_at"> = {
  issue_number: 1, title: "", slug: "", pdf_url: "", cover_url: "",
  published_at: new Date().toISOString().slice(0, 10),
};

async function fetchMagazines() {
  const supabase = createClient();
  const { data } = await supabase.from("magazines").select("*").order("issue_number", { ascending: false });
  return (data as MagazineIssue[]) || [];
}

export default function MagazineManager() {
  const [items, setItems] = useState<MagazineIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    let active = true;
    fetchMagazines().then(issues => {
      if (active) {
        setItems(issues);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  function openForm(issue?: MagazineIssue) {
    setEditingId(issue?.id ?? null);
    setForm(issue ? { ...issue, cover_url: issue.cover_url ?? "" } : { ...EMPTY });
    setError("");
    setSaved("");
    setFormOpen(true);
    if (issue) requestAnimationFrame(() => document.getElementById("magazine-form-heading")?.focus());
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError(""); setSaved("");
    const supabase = createClient();
    const fields = {
      issue_number: form.issue_number, title: form.title, slug: form.slug,
      pdf_url: form.pdf_url, cover_url: form.cover_url, published_at: form.published_at,
    };
    const magazines = supabase.from("magazines");
    const { error: err } = editingId
      ? await magazines.update(fields).eq("id", editingId).select("id").single()
      : await magazines.insert(fields);
    if (err) setError(err.message);
    else {
      setSaved(editingId ? "Dergi sayısı güncellendi." : "Dergi sayısı eklendi.");
      setFormOpen(false);
      setItems(await fetchMagazines());
    }
    setSaving(false);
  }

  async function deleteIssue(id: string) {
    if (!confirm("Bu dergi sayısı silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("magazines").delete().eq("id", id);
    setItems(prev => prev.filter(i => i.id !== id));
    setActionId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-red-700" />
            Dergi Sayıları
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            Dergi sayılarını ekleyin veya düzenleyin. Heyzine, Google Drive ve doğrudan PDF bağlantıları desteklenir.
            <br/>
            <span className="text-zinc-400">Drive dosyası bağlantıya sahip herkese açık olmalı.</span>
          </p>
        </div>
        <button type="button" onClick={() => openForm()} disabled={saving}
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 inline-flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" />Sayı Ekle
        </button>
      </div>

      {saved && <p role="status" className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">{saved}</p>}

      {formOpen && (
        <form onSubmit={handleSave} className="bg-white border border-red-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 id="magazine-form-heading" tabIndex={-1} className="font-bold text-zinc-900">{editingId ? "Dergi Sayısını Düzenle" : "Yeni Dergi Sayısı"}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Sayı Numarası *</label>
              <input type="number" required min={1} value={form.issue_number}
                onChange={e => setForm(p => ({ ...p, issue_number: Number(e.target.value), slug: editingId ? p.slug : `sayi${e.target.value}` }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Sayı Başlığı *</label>
              <input type="text" required value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="Örn: Bahar 2025" className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">URL Slug (ör: sayi1) *</label>
              <input type="text" required value={form.slug}
                onChange={e => setForm(p => ({ ...p, slug: e.target.value }))}
                placeholder="sayi1" className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
              <p className="text-[11px] text-zinc-400 mt-1">Bu değer sayının doğrudan bağlantısında kullanılır.</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Yayın Tarihi *</label>
              <input type="date" required value={form.published_at}
                onChange={e => setForm(p => ({ ...p, published_at: e.target.value }))}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Heyzine veya PDF Bağlantısı *</label>
            <input type="url" required value={form.pdf_url}
              onChange={e => setForm(p => ({ ...p, pdf_url: e.target.value }))}
              placeholder="https://heyzine.com/flip-book/…"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Kapak Görseli URL (Opsiyonel)</label>
            <input type="url" value={form.cover_url}
              onChange={e => setForm(p => ({ ...p, cover_url: e.target.value }))}
              placeholder="https://..." className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>

          {error && <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}

          <div className="flex gap-2">
            <button type="submit" disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer">
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Kaydediliyor...</> : <><Check className="w-4 h-4" />Kaydet</>}
            </button>
            <button type="button" onClick={() => setFormOpen(false)} disabled={saving}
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
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">Henüz dergi sayısı eklenmedi.</div>
      ) : (
        <div className="space-y-3">
          {items.map(issue => (
            <div key={issue.id} className="bg-white border border-zinc-200 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-zinc-900">{issue.issue_number}. Sayı — {issue.title}</span>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {new Date(issue.published_at).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}
                    {" · "}<code className="text-xs text-zinc-400">/dergi/{issue.slug}.pdf</code>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => openForm(issue)} disabled={saving || actionId === issue.id}
                  className="p-2 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                  title="Düzenle" aria-label={`${issue.title} sayısını düzenle`}>
                  <Pencil className="w-4 h-4" />
                </button>
                <a href={`/dergi/${issue.slug}.pdf`} target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 cursor-pointer" title="PDF'i Aç">
                  <FileText className="w-4 h-4" />
                </a>
                <button type="button" onClick={() => deleteIssue(issue.id)} disabled={actionId === issue.id || (formOpen && editingId === issue.id)}
                  className="p-2 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 cursor-pointer">
                  {actionId === issue.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
