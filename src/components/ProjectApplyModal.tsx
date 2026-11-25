"use client";

import { useState } from "react";
import { Plus, X, Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ProjectApplyModal() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: insertErr } = await supabase.from("projects").insert({
        title,
        owner_name: ownerName,
        owner_email: ownerEmail,
        description,
        github_url: githubUrl,
        demo_url: demoUrl,
        image_url: imageUrl,
        status: "pending",
      });

      if (insertErr) throw new Error(insertErr.message);

      setSuccess(true);
      setTitle("");
      setOwnerName("");
      setOwnerEmail("");
      setDescription("");
      setGithubUrl("");
      setDemoUrl("");
      setImageUrl("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Başvuru gönderilemedi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSuccess(false);
          setError("");
          setOpen(true);
        }}
        className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 shadow-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Proje Ekleme Başvurusu
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-zinc-200 max-h-[90vh] overflow-y-auto relative">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            {success ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                <h3 className="text-xl font-bold text-zinc-900">
                  Başvurunuz Alındı!
                </h3>
                <p className="text-sm text-zinc-600">
                  Projeniz moderatör onayına gönderildi. Onaylandıktan sonra Projeler sayfasında yayınlanacaktır.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-4 px-5 py-2 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 cursor-pointer"
                >
                  Tamam
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900">
                    Proje Ekleme Başvurusu
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Başvurunuz moderatör onayından sonra sayfada yayınlanır.
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Proje Adı *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Örn: YBS Ders Notu Platformu"
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Proje Sahibi / Ekip *
                    </label>
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Ad Soyad"
                      className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      İletişim E-posta
                    </label>
                    <input
                      type="email"
                      value={ownerEmail}
                      onChange={(e) => setOwnerEmail(e.target.value)}
                      placeholder="ornek@ogrenci.hbv.edu.tr"
                      className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Proje Açıklaması *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Projenin amacı ve kullanılan teknolojiler..."
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      GitHub Linki
                    </label>
                    <input
                      type="url"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Canlı Demo / Site Linki
                    </label>
                    <input
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Proje Kapak Görseli URL (Opsiyonel)
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Gönderiliyor...
                    </>
                  ) : (
                    "Başvuruyu Gönder"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
