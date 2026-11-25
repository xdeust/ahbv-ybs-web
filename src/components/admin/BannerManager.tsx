"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Image as ImageIcon, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { BannerPopup } from "@/types/database";

export default function BannerManager() {
  const [banner, setBanner] = useState<BannerPopup | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.from("banner_popup").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setBanner(data as BannerPopup);
      setLoading(false);
    });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!banner) return;
    setSaving(true);
    setError("");
    setSaved(false);

    const supabase = createClient();
    const { error: err } = await supabase.from("banner_popup").update({
      is_active: banner.is_active,
      title: banner.title,
      description: banner.description,
      image_url: banner.image_url,
      link_url: banner.link_url,
      link_text: banner.link_text,
      updated_at: new Date().toISOString(),
    }).eq("id", 1);

    if (err) setError(err.message);
    else setSaved(true);
    setSaving(false);
  }

  if (loading) return <div className="p-8 text-sm text-zinc-500">Yükleniyor...</div>;
  if (!banner) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-red-700" />
          Giriş Afişi (Popup) Yönetimi
        </h2>
        <p className="text-sm text-zinc-500 mt-1">
          Siteye giren her ziyaretçinin karşısına çıkan duyuru afişini buradan düzenleyin.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-5 shadow-sm">

        {/* Aktif / Pasif Toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 border border-zinc-200">
          <div>
            <p className="font-semibold text-zinc-900">Afiş Durumu</p>
            <p className="text-xs text-zinc-500 mt-0.5">
              {banner.is_active ? "Afiş şu an ziyaretçilere gösteriliyor" : "Afiş şu an kapalı (ziyaretçiler görmez)"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBanner(prev => prev ? { ...prev, is_active: !prev.is_active } : prev)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              banner.is_active ? "bg-red-700 text-white hover:bg-red-800" : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300"
            }`}
          >
            {banner.is_active ? <><Eye className="w-4 h-4" /> Aktif</> : <><EyeOff className="w-4 h-4" /> Pasif</>}
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Afiş Başlığı</label>
          <input type="text" value={banner.title} onChange={e => setBanner(p => p ? { ...p, title: e.target.value } : p)}
            placeholder="Örn: 2. YBS Zirvesi Kayıtları Açıldı!"
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Açıklama</label>
          <textarea rows={3} value={banner.description} onChange={e => setBanner(p => p ? { ...p, description: e.target.value } : p)}
            placeholder="Kısa duyuru metni..."
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">Afiş Görseli URL</label>
          <input type="url" value={banner.image_url} onChange={e => setBanner(p => p ? { ...p, image_url: e.target.value } : p)}
            placeholder="https://..."
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Buton Linki</label>
            <input type="url" value={banner.link_url} onChange={e => setBanner(p => p ? { ...p, link_url: e.target.value } : p)}
              placeholder="https://..."
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Buton Metni</label>
            <input type="text" value={banner.link_text} onChange={e => setBanner(p => p ? { ...p, link_text: e.target.value } : p)}
              placeholder="Örn: Kayıt Ol"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
          </div>
        </div>

        {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
        {saved && <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">✓ Afiş kaydedildi.</p>}

        <button type="submit" disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer">
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Kaydediliyor...</> : <><Save className="w-4 h-4" />Kaydet</>}
        </button>
      </form>
    </div>
  );
}
