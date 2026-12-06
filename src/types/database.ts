export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  is_super_admin: boolean;
  can_manage_banner: boolean;
  can_manage_alumni: boolean;
  can_manage_projects: boolean;
  can_manage_events: boolean;
  can_manage_magazine: boolean;
  can_manage_team: boolean;
  can_manage_settings: boolean;
  can_manage_feedback: boolean;
  created_at: string;
}

export type PermissionKey =
  | "can_manage_banner"
  | "can_manage_alumni"
  | "can_manage_projects"
  | "can_manage_events"
  | "can_manage_magazine"
  | "can_manage_team"
  | "can_manage_settings"
  | "can_manage_feedback";

export const PERMISSION_LABELS: { key: PermissionKey; label: string; description: string }[] = [
  { key: "can_manage_banner", label: "Afiş (Popup) Yönetimi", description: "Site girişindeki açılır afişi düzenleme" },
  { key: "can_manage_alumni", label: "Mezun Yönetimi", description: "Mezun başvurularını onaylama / silme" },
  { key: "can_manage_projects", label: "Proje Yönetimi", description: "Proje başvurularını onaylama / silme" },
  { key: "can_manage_events", label: "Faaliyet Yönetimi", description: "Etkinlik ekleme / düzenleme / silme" },
  { key: "can_manage_magazine", label: "Dergi Yönetimi", description: "Dergi sayısı ve PDF ekleme / silme" },
  { key: "can_manage_team", label: "Biz Kimiz / Ekip Yönetimi", description: "Yönetim kurulu ve komiteleri düzenleme" },
  { key: "can_manage_settings", label: "Genel Ayarlar", description: "Katılım linki, sosyal medya ve iletişim bilgileri" },
  { key: "can_manage_feedback", label: "İstek & Şikayet Yönetimi", description: "Gelen istek ve şikayetleri okuma / silme" },
];

export interface SiteSettings {
  id: number;
  tagline: string;
  address: string;
  email: string;
  join_link: string;
  instagram_url: string;
  linkedin_url: string;
  whatsapp_url: string;
  youtube_url: string;
  about_story: string;
  about_vision: string;
  about_mission: string;
  updated_at: string;
}

export interface BannerPopup {
  id: number;
  is_active: boolean;
  title: string;
  description: string;
  image_url: string;
  link_url: string;
  link_text: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  role: string;
  committee: string;
  photo_url: string;
  linkedin_url: string;
  sort_order: number;
  created_at: string;
}

export interface CommitteeCard {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon_name: string;
  sort_order: number;
  created_at: string;
}

export interface FeedbackItem {
  id: string;
  type: "istek" | "sikayet";
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image_url: string;
  registration_url: string;
  is_upcoming: boolean;
  created_at: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  owner_name: string;
  owner_email: string;
  github_url: string;
  demo_url: string;
  image_url: string;
  status: ApprovalStatus;
  created_at: string;
}

export interface MagazineIssue {
  id: string;
  issue_number: number;
  title: string;
  slug: string;
  pdf_url: string;
  cover_url: string;
  published_at: string;
  created_at: string;
}

export interface AlumniItem {
  id: string;
  full_name: string;
  company: string;
  position: string;
  graduation_year: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  photo_url: string;
  status: ApprovalStatus;
  created_at: string;
}
