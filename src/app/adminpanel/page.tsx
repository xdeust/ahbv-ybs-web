"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  LogOut,
  ShieldCheck,
  Image as ImageIcon,
  Users,
  FolderGit2,
  Calendar,
  BookOpen,
  UserCheck,
  Settings,
  ExternalLink,
  Loader2,
  Inbox,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { AdminProfile, PermissionKey } from "@/types/database";
import ModeratorManager from "@/components/admin/ModeratorManager";
import BannerManager from "@/components/admin/BannerManager";
import AlumniManager from "@/components/admin/AlumniManager";
import ProjectsManager from "@/components/admin/ProjectsManager";
import EventsManager from "@/components/admin/EventsManager";
import MagazineManager from "@/components/admin/MagazineManager";
import TeamManager from "@/components/admin/TeamManager";
import SettingsManager from "@/components/admin/SettingsManager";
import FeedbackManager from "@/components/admin/FeedbackManager";

type TabId =
  | "banner"
  | "alumni"
  | "projects"
  | "events"
  | "magazine"
  | "team"
  | "feedback"
  | "settings"
  | "moderators";

interface TabDef {
  id: TabId;
  label: string;
  perm?: PermissionKey;
  superOnly?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_TABS: TabDef[] = [
  { id: "banner", label: "Giriş Afişi (Popup)", perm: "can_manage_banner", icon: ImageIcon },
  { id: "alumni", label: "Mezun Başvuruları", perm: "can_manage_alumni", icon: UserCheck },
  { id: "projects", label: "Proje Başvuruları", perm: "can_manage_projects", icon: FolderGit2 },
  { id: "events", label: "Faaliyetlerimiz", perm: "can_manage_events", icon: Calendar },
  { id: "magazine", label: "Dergi Sayıları", perm: "can_manage_magazine", icon: BookOpen },
  { id: "team", label: "Biz Kimiz & Ekip", perm: "can_manage_team", icon: Users },
  { id: "feedback", label: "İstek & Şikayetler", perm: "can_manage_feedback", icon: Inbox },
  { id: "settings", label: "Genel Ayarlar", perm: "can_manage_settings", icon: Settings },
  { id: "moderators", label: "Moderatörler & Yetkiler", superOnly: true, icon: ShieldCheck },
];

export default function AdminPanelPage() {
  const [configured] = useState(() => isSupabaseConfigured());
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [activeTab, setActiveTab] = useState<TabId | null>(null);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const loadProfile = useCallback(async () => {
    if (!configured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("admin_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error || !data) {
      setAuthError("Bu hesabın yönetim paneli yetkisi bulunmuyor.");
      await supabase.auth.signOut();
      setProfile(null);
      setLoading(false);
      return;
    }

    setProfile(data);
    const firstAllowed = ADMIN_TABS.find((t) =>
      data.is_super_admin
        ? true
        : t.perm
        ? Boolean(data[t.perm])
        : false
    );
    setActiveTab(firstAllowed ? firstAllowed.id : null);
    setLoading(false);
  }, [configured]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setSigningIn(true);
    setAuthError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setAuthError("E-posta veya şifre hatalı.");
      setSigningIn(false);
      return;
    }

    await loadProfile();
    setSigningIn(false);
  }

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setProfile(null);
    setActiveTab(null);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-red-700" />
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-zinc-200 rounded-2xl p-8 space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-700 text-white font-bold flex items-center justify-center">
            YBS
          </div>
          <h1 className="text-xl font-bold text-zinc-900">
            Supabase Anahtarları Bekleniyor
          </h1>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Yönetim panelinin aktif olması için <code className="text-red-700 font-mono">.env.local</code> dosyasına Supabase <strong>Anon Key</strong> ve <strong>Service Role Key</strong> bilgilerinizi ekleyip geliştirme sunucusunu yeniden başlatmanız gerekir.
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-red-700 text-white font-bold flex items-center justify-center mx-auto">
              YBS
            </div>
            <h1 className="text-2xl font-bold text-zinc-900">
              HBV YBS Yönetim Paneli
            </h1>
            <p className="text-sm text-zinc-500">
              Yönetici veya moderatör hesabınızla giriş yapın
            </p>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                E-posta
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yonetici@hbvybs.org"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Şifre
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-red-600"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-2.5 rounded-xl bg-red-700 text-white font-semibold text-sm hover:bg-red-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {signingIn ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button>
          </form>

          <div className="text-center">
            <Link
              href="/"
              className="text-xs text-zinc-500 hover:text-red-700 transition-colors"
            >
              ← Ana Siteye Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const allowedTabs = ADMIN_TABS.filter((tab) => {
    if (profile.is_super_admin) return true;
    if (tab.superOnly) return false;
    return tab.perm ? Boolean(profile[tab.perm]) : false;
  });

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col md:flex-row">
      {/* Sol Kenar Çubuğu */}
      <aside className="w-full md:w-72 bg-white border-b md:border-b-0 md:border-r border-zinc-200 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-700 text-white font-bold text-sm flex items-center justify-center">
              YBS
            </div>
            <div>
              <p className="font-bold text-zinc-900 text-sm">HBV YBS Panel</p>
              <p className="text-xs text-zinc-500">
                {profile.is_super_admin ? "Ana Yönetici" : "Moderatör"}
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            {allowedTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-red-700 text-white shadow-sm"
                      : "text-zinc-700 hover:bg-red-50 hover:text-red-700"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-zinc-200 space-y-2">
          <div className="px-2">
            <p className="text-xs font-semibold text-zinc-900">
              {profile.full_name}
            </p>
            <p className="text-[11px] text-zinc-500 truncate">{profile.email}</p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-zinc-600 hover:bg-zinc-100 flex items-center gap-2"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Siteyi Görüntüle
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-red-700 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Ana İçerik Alanı */}
      <main className="flex-1 p-6 sm:p-8 max-w-5xl">
        {allowedTabs.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center">
            <p className="font-semibold text-zinc-900">
              Henüz size atanmış bir modül yetkisi yok.
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Ana yöneticiden yetki tiklerinizi açmasını isteyebilirsiniz.
            </p>
          </div>
        ) : activeTab === "moderators" && profile.is_super_admin ? (
          <ModeratorManager />
        ) : activeTab === "banner" ? (
          <BannerManager />
        ) : activeTab === "alumni" ? (
          <AlumniManager />
        ) : activeTab === "projects" ? (
          <ProjectsManager />
        ) : activeTab === "events" ? (
          <EventsManager />
        ) : activeTab === "magazine" ? (
          <MagazineManager />
        ) : activeTab === "team" ? (
          <TeamManager />
        ) : activeTab === "feedback" ? (
          <FeedbackManager />
        ) : activeTab === "settings" ? (
          <SettingsManager />
        ) : (
          <div className="bg-white border border-zinc-200 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-zinc-900">
              {allowedTabs.find((t) => t.id === activeTab)?.label}
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Bu modülün yönetim arayüzü Faz 4 aşamasında eklenecektir.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
