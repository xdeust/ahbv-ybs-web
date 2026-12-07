import { createServerSupabase } from "@/lib/supabase/server";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-config";
import {
  SiteSettings,
  BannerPopup,
  TeamMember,
  CommitteeCard,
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

    if (data) {
      const settings = data as SiteSettings;
      const email = settings.email?.trim();
      return {
        ...settings,
        email: !email || email.toLowerCase() === "hacibayramybs@gmail.com"
          ? DEFAULT_SITE_SETTINGS.email
          : email,
      };
    }
  } catch {
    // Varsayılan ayarlara düş
  }

  return {
    id: 1,
    tagline: DEFAULT_SITE_SETTINGS.tagline,
    address: DEFAULT_SITE_SETTINGS.address,
    email: DEFAULT_SITE_SETTINGS.email,
    join_link: "https://docs.google.com/forms/d/e/1FAIpQLSfJCumHifGX-lL1m51H9q8A9OpTKMf6LrQVaQQn90iiin6upw/viewform",
    instagram_url: DEFAULT_SITE_SETTINGS.instagramUrl,
    linkedin_url: "https://www.linkedin.com/company/ankara-hac%C4%B1-bayram-veli-%C3%BCniversitesi-y%C3%B6netim-bili%C5%9Fim-sistemleri-toplulu%C4%9Fu/home/",
    whatsapp_url: "https://chat.whatsapp.com/ClT5yMIL9WXDwX09g6pxl5",
    youtube_url: DEFAULT_SITE_SETTINGS.youtubeUrl,
    about_story:
      "HBV Yönetim Bilişim Sistemleri Topluluğu, öğrencileri bilişim ve iş dünyasına hazırlamak amacıyla kurulmuştur.",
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

const DEFAULT_COMMITTEES: CommitteeCard[] = [
  {
    id: "default-1",
    title: "Yazılım & Teknoloji",
    description:
      "Web, veri analitiği ve yapay zeka alanlarında gerçek öğrenci projeleri geliştirir, teknik atölyeler düzenler.",
    tag: "Proje & Ar-Ge",
    icon_name: "code",
    sort_order: 1,
    created_at: "",
  },
  {
    id: "default-2",
    title: "Organizasyon & Zirve",
    description:
      "Sektör liderlerini kampüse taşıyan büyük YBS zirvelerini, söyleşileri ve kariyer günlerini planlar.",
    tag: "Etkinlik",
    icon_name: "megaphone",
    sort_order: 2,
    created_at: "",
  },
  {
    id: "default-3",
    title: "Tasarım & Medya",
    description:
      "Topluluğun görsel kimliğini, etkinlik afişlerini, sosyal medya içeriklerini ve YBS Dergi tasarımını üretir.",
    tag: "Kreatif",
    icon_name: "palette",
    sort_order: 3,
    created_at: "",
  },
  {
    id: "default-4",
    title: "Kurumsal İletişim",
    description:
      "Şirketlerle sponsorluk, staj iş birlikleri ve mezun ağı bağlantılarını kurarak öğrencilere fırsatlar yaratır.",
    tag: "Network & Kariyer",
    icon_name: "handshake",
    sort_order: 4,
    created_at: "",
  },
];

export async function getCommittees(): Promise<CommitteeCard[]> {
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase
      .from("committees")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      return data as CommitteeCard[];
    }
  } catch {
    // Varsayılan komitelere düş
  }
  return DEFAULT_COMMITTEES;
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
