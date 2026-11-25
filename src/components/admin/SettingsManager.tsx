"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Settings } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { SiteSettings } from "@/types/database";

export default function SettingsManager() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.from("site_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setSettings(data as SiteSettings);
      setLoading(false);
    });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true); setError(""); setSaved(false);
    const supabase = createClient();
    const { error: err } = await supabase.from("site_settings").update({
      tagline: settings.tagline,
      address: settings.address,
      email: settings.email,
      join_link: settings.join_link,
      instagram_url: settings.instagram_url,
      linkedin_url: settings.linkedin_url,
      whatsapp_url: settings.whatsapp_url,
      youtube_url: settings.youtube_url,
      about_story: settings.about_story,
      about_vision: settings.about_vision,
      about_mission: settings.about_mission,
      updated_at: new Date().toISOString(),
    }).eq("id", 1);
    if (err) setError(err.message);
    else setSaved(true);
    setSaving(false);
  }

  if (loading) return <div className="p-8 text-sm text-zinc-500">Yükleniyor...</div>;
  if (!settings) return null;

  const field = (label: string, key: keyof SiteSettings, type = "text", placeholder = "") => (
    <div>
      <label className="block text-xs font-semibold text-zinc-700 mb-1">{label}</label>
      <input type={type} value={(settings[key] as string) || ""}
        onChange={e => setSettings(p => p ? { ...p, [key]: e.target.value } : p)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
    </div>
  );

  const textarea = (label: string, key: keyof SiteSettings) => (
    <div>
      <label className="block text-xs font-semibold text-zinc-700 mb-1">{label}</label>
      <textarea rows={3} value={(settings[key] as string) || ""}
        onChange={e => setSettings(p => p ? { ...p, [key]: e.target.value } : p)}
        className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
          <Settings className="w-6 h-6 text-red-700" />
          Genel Ayarlar
        </h2>
        <p className="text-sm text-zinc-500 mt-1">
          İletişim bilgileri, sosyal medya linkleri, Biz Kimiz içerikleri ve üyelik formu linki.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* İletişim & Temel Bilgiler */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="font-bold text-zinc-900 text-base">İletişim &amp; Temel Bilgiler</h3>
          {field("Topluluk Sloganı", "tagline")}
          {field("Adres", "address")}
          {field("E-posta", "email", "email")}
          {field("Topluluğa Katılım Linki (Google Form vb.)", "join_link", "url", "https://forms.gle/...")}
        </div>

        {/* Sosyal Medya */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="font-bold text-zinc-900 text-base">Sosyal Medya Linkleri</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field("Instagram", "instagram_url", "url", "https://instagram.com/...")}
            {field("LinkedIn", "linkedin_url", "url", "https://linkedin.com/...")}
            {field("WhatsApp", "whatsapp_url", "url", "https://whatsapp.com/...")}
            {field("YouTube", "youtube_url", "url", "https://youtube.com/...")}
          </div>
        </div>

        {/* Biz Kimiz İçerikleri */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="font-bold text-zinc-900 text-base">Biz Kimiz — Metin İçerikleri</h3>
          {textarea("Topluluğun Hikayesi", "about_story")}
          {textarea("Vizyonumuz", "about_vision")}
          {textarea("Misyonumuz", "about_mission")}
        </div>

        {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
        {saved && <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">✓ Ayarlar kaydedildi.</p>}

        <button type="submit" disabled={saving}
          className="px-6 py-3 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer">
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Kaydediliyor...</> : <><Save className="w-4 h-4" />Ayarları Kaydet</>}
        </button>
      </form>
    </div>
  );
}
