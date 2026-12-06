"use client";

import { useState, useEffect, useCallback } from "react";
import { Inbox, Check, Trash2, Loader2, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { FeedbackItem } from "@/types/database";

type Filter = "all" | "unread" | "read";

export default function FeedbackManager() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [filter, setFilter] = useState<Filter>("unread");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchFeedback = useCallback(async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    let query = supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false });

    if (filter === "unread") query = query.eq("is_read", false);
    if (filter === "read") query = query.eq("is_read", true);

    const { data, error: err } = await query;
    if (err) setError(err.message);
    setItems((data as FeedbackItem[]) || []);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  async function toggleRead(item: FeedbackItem) {
    setActionId(item.id);
    const supabase = createClient();
    const { error: err } = await supabase
      .from("feedback")
      .update({ is_read: !item.is_read })
      .eq("id", item.id);
    if (err) setError(err.message);
    else fetchFeedback();
    setActionId(null);
  }

  async function deleteItem(id: string) {
    if (!confirm("Bu kayıt kalıcı olarak silinecek. Emin misin?")) return;
    setActionId(id);
    const supabase = createClient();
    await supabase.from("feedback").delete().eq("id", id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    setActionId(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
          <Inbox className="w-6 h-6 text-red-700" />
          İstek &amp; Şikayetler
        </h2>
        <p className="text-sm text-zinc-500 mt-1">
          Ziyaretçilerden ve öğrencilerden gelen istek, öneri ve şikayetleri buradan inceleyebilirsiniz.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {[
          { key: "unread" as Filter, label: "Okunmamış" },
          { key: "read" as Filter, label: "Okunanlar" },
          { key: "all" as Filter, label: "Tümü" },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              filter === f.key
                ? "bg-red-700 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
          {error}
        </p>
      )}

      {loading ? (
        <div className="p-8 text-center text-sm text-zinc-500">Yükleniyor...</div>
      ) : items.length === 0 ? (
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 text-center text-sm text-zinc-500">
          Bu kategoride istek veya şikayet bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.type === "sikayet"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {item.type === "sikayet" ? "Şikayet" : "İstek / Öneri"}
                    </span>
                    <h3 className="font-bold text-zinc-900">{item.subject}</h3>
                  </div>
                  <p className="text-xs text-zinc-500 flex items-center gap-2">
                    <span>{item.sender_name || "Anonim"}</span>
                    {item.sender_email && (
                      <a
                        href={`mailto:${item.sender_email}`}
                        className="inline-flex items-center gap-1 text-red-700 hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {item.sender_email}
                      </a>
                    )}
                  </p>
                </div>
                <span className="text-[11px] text-zinc-400">
                  {new Date(item.created_at).toLocaleDateString("tr-TR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line">
                {item.message}
              </p>

              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleRead(item)}
                  disabled={actionId === item.id}
                  className="px-3.5 py-1.5 rounded-xl bg-zinc-100 text-zinc-700 text-xs font-semibold hover:bg-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {actionId === item.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  {item.is_read ? "Okunmadı İşaretle" : "Okundu İşaretle"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  disabled={actionId === item.id}
                  className="p-2 rounded-lg text-zinc-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                >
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
