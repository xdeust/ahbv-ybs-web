"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, MessageSquarePlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function FeedbackForm() {
  const [type, setType] = useState<"istek" | "sikayet">("istek");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);

    try {
      const supabase = createClient();
      const { error: insertErr } = await supabase.from("feedback").insert({
        type,
        sender_name: senderName,
        sender_email: senderEmail,
        subject,
        message,
      });

      if (insertErr) throw new Error(insertErr.message);

      setSuccess(true);
      setSenderName("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mesaj gönderilemedi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
          <MessageSquarePlus className="w-5 h-5 text-red-700" />
          İstek &amp; Şikayet Kutusu
        </h2>
        <p className="text-sm text-zinc-600 mt-1">
          Topluluğumuzla ilgili öneri, istek veya şikayetlerinizi iletebilirsiniz. İsterseniz adınızı ve e-postanızı boş bırakarak anonim gönderebilirsiniz.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>İletiniz başarıyla yönetim paneline gönderildi. Teşekkür ederiz!</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setType("istek")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              type === "istek"
                ? "bg-red-700 text-white border-red-700"
                : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-red-300"
            }`}
          >
            İstek / Öneri
          </button>
          <button
            type="button"
            onClick={() => setType("sikayet")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              type === "sikayet"
                ? "bg-red-700 text-white border-red-700"
                : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-red-300"
            }`}
          >
            Şikayet
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Ad Soyad (Opsiyonel)
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Anonim bırakabilirsiniz"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              E-posta (Opsiyonel)
            </label>
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="Dönüş isterseniz yazın"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">
            Konu *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Kısa başlık"
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1">
            Mesajınız *
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="İstek veya şikayetinizi detaylıca yazabilirsiniz..."
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Gönderiliyor...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Gönder
            </>
          )}
        </button>
      </form>
    </div>
  );
}
