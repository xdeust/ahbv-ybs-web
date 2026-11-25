import { createServerSupabase } from "@/lib/supabase/server";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-config";
import {
  SiteSettings,
  BannerPopup,
  TeamMember,
  EventItem,
  ProjectItem,
  MagazineIssue,
  AlumniItem,
} from "@/types/database";

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .single();

    if (data) return data as SiteSettings;
  } catch {
    // Varsayılan ayarlara düş
  }

  return {
    id: 1,
    tagline: DEFAULT_SITE_SETTINGS.tagline,
    address: DEFAULT_SITE_SETTINGS.address,
    email: DEFAULT_SITE_SETTINGS.email,
    join_link: DEFAULT_SITE_SETTINGS.joinLink,
    instagram_url: DEFAULT_SITE_SETTINGS.instagramUrl,
    linkedin_url: DEFAULT_SITE_SETTINGS.linkedinUrl,
    whatsapp_url: DEFAULT_SITE_SETTINGS.whatsappUrl,
    youtube_url: DEFAULT_SITE_SETTINGS.youtubeUrl,
    about_story:
      "AHBV Yönetim Bilişim Sistemleri Topluluğu, öğrencileri bilişim ve iş dünyasına hazırlamak amacıyla kurulmuştur.",
    about_vision:
      "Teknoloji ve yönetim bilimini birleştiren, sektöre yön veren YBS profesyonelleri yetiştirmek.",
    about_mission:
      "Zirveler, teknik atölyeler, projeler ve yayınlarla öğrencilerin gelişimini desteklemek.",
    updated_at: new Date().toISOString(),
  };
}

export async function getBannerPopup(): Promise<BannerPopup | null> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("banner_popup")
      .select("*")
      .eq("id", 1)
      .single();
    return (data as BannerPopup) || null;
  } catch {
    return null;
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("team_members")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    return (data as TeamMember[]) || [];
  } catch {
    return [];
  }
}

export async function getEvents(): Promise<EventItem[]> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: false });
    return (data as EventItem[]) || [];
  } catch {
    return [];
  }
}

export async function getApprovedProjects(): Promise<ProjectItem[]> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    return (data as ProjectItem[]) || [];
  } catch {
    return [];
  }
}

export async function getMagazines(): Promise<MagazineIssue[]> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("magazines")
      .select("*")
      .order("issue_number", { ascending: false });
    return (data as MagazineIssue[]) || [];
  } catch {
    return [];
  }
}

export async function getApprovedAlumni(): Promise<AlumniItem[]> {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("alumni")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    return (data as AlumniItem[]) || [];
  } catch {
    return [];
  }
}
