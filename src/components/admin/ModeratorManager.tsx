"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, UserPlus, Trash2, Check, Loader2 } from "lucide-react";
import { AdminProfile, PERMISSION_LABELS, PermissionKey } from "@/types/database";

export default function ModeratorManager() {
  const [moderators, setModerators] = useState<AdminProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  // Yeni moderatör formu
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPerms, setNewPerms] = useState<Record<PermissionKey, boolean>>({
    can_manage_banner: false,
    can_manage_alumni: false,
    can_manage_projects: false,
    can_manage_events: false,
    can_manage_magazine: false,
    can_manage_team: false,
    can_manage_settings: false,
    can_manage_feedback: false,
  });
  const [creating, setCreating] = useState(false);

  async function fetchModerators() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/moderators");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Liste alınamadı");
      setModerators(data.moderators || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchModerators();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError("");
    try {
      const res = await fetch("/api/admin/moderators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          ...newPerms,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Moderatör oluşturulamadı");

      setFullName("");
      setEmail("");
      setPassword("");
      setNewPerms({
        can_manage_banner: false,
        can_manage_alumni: false,
        can_manage_projects: false,
        can_manage_events: false,
        can_manage_magazine: false,
        can_manage_team: false,
        can_manage_settings: false,
        can_manage_feedback: false,
      });
      await fetchModerators();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setCreating(false);
    }
  }

  async function togglePermission(mod: AdminProfile, key: PermissionKey) {
    if (mod.is_super_admin) return;
    setSavingId(mod.id);
    setError("");

    const updated = { ...mod, [key]: !mod[key] };
    setModerators((prev) => prev.map((m) => (m.id === mod.id ? updated : m)));

    try {
      const res = await fetch("/api/admin/moderators", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: mod.id,
          can_manage_banner: updated.can_manage_banner,
          can_manage_alumni: updated.can_manage_alumni,
          can_manage_projects: updated.can_manage_projects,
          can_manage_events: updated.can_manage_events,
          can_manage_magazine: updated.can_manage_magazine,
          can_manage_team: updated.can_manage_team,
          can_manage_settings: updated.can_manage_settings,
          can_manage_feedback: updated.can_manage_feedback,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Yetki güncellenemedi");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yetki güncellenemedi");
      await fetchModerators();
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(mod: AdminProfile) {
    if (mod.is_super_admin) return;
    if (!confirm(`${mod.full_name} (${mod.email}) hesabını silmek istediğine emin misin?`)) {
      return;
    }
    setSavingId(mod.id);
    try {
      const res = await fetch(`/api/admin/moderators?id=${mod.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Silinemedi");
      setModerators((prev) => prev.filter((m) => m.id !== mod.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Silme hatası");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-red-700" />
          Moderatörler &amp; Tik Bazlı Yetkiler
        </h2>
        <p className="text-sm text-zinc-600 mt-1">
          Ana Yönetici olarak yeni moderatör hesapları oluşturabilir ve her moderatörün yetkilerini tik atarak anında açıp kapatabilirsiniz.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
          {error}
        </div>
      )}

      {/* Yeni Moderatör Ekleme Kartı */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-5 shadow-sm"
      >
        <h3 className="font-bold text-zinc-900 flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-red-700" />
          Yeni Moderatör Oluştur
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Ad Soyad
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Örn: Ayşe Yılmaz"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              E-posta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ayse@hbvybs.org"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Başlangıç Şifresi
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-zinc-700 mb-2.5">
            Verilecek Yetkiler (Tik Atın):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {PERMISSION_LABELS.map((perm) => (
              <label
                key={perm.key}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                  newPerms[perm.key]
                    ? "border-red-600 bg-red-50/70"
                    : "border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={newPerms[perm.key]}
                  onChange={(e) =>
                    setNewPerms((prev) => ({
                      ...prev,
                      [perm.key]: e.target.checked,
                    }))
                  }
                  className="mt-0.5 accent-red-700 w-4 h-4 cursor-pointer"
                />
                <div className="leading-tight">
                  <span className="block text-xs font-semibold text-zinc-900">
                    {perm.label}
                  </span>
                  <span className="block text-[11px] text-zinc-500 mt-0.5">
                    {perm.description}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer"
        >
          {creating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Oluşturuluyor...
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              Moderatör Ekle
            </>
          )}
        </button>
      </form>

      {/* Mevcut Moderatörler Listesi */}
      <div className="space-y-4">
        <h3 className="font-bold text-zinc-900">Kayıtlı Hesaplar</h3>
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500 bg-white border border-zinc-200 rounded-2xl">
            Yükleniyor...
          </div>
        ) : (
          <div className="space-y-4">
            {moderators.map((mod) => (
              <div
                key={mod.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-zinc-900">
                        {mod.full_name}
                      </span>
                      {mod.is_super_admin ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-red-700 text-white text-[11px] font-semibold">
                          Ana Yönetici
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-semibold">
                          Moderatör
                        </span>
                      )}
                      {savingId === mod.id && (
                        <span className="text-xs text-red-700 inline-flex items-center gap-1">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Kaydediliyor
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">{mod.email}</p>
                  </div>

                  {!mod.is_super_admin && (
                    <button
                      type="button"
                      onClick={() => handleDelete(mod)}
                      className="p-2 rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Moderatörü Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {mod.is_super_admin ? (
                  <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-red-700" />
                    Ana yönetici tüm modüllere sınırsız yetkiye sahiptir.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {PERMISSION_LABELS.map((perm) => (
                      <label
                        key={perm.key}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                          mod[perm.key]
                            ? "border-red-600 bg-red-50 text-red-900"
                            : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={mod[perm.key]}
                          onChange={() => togglePermission(mod, perm.key)}
                          className="accent-red-700 w-4 h-4 cursor-pointer"
                        />
                        <span>{perm.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
