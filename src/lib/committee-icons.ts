import {
  Code2,
  Cpu,
  Database,
  Globe,
  Megaphone,
  Calendar,
  Palette,
  Camera,
  Video,
  Handshake,
  Briefcase,
  Award,
  Rocket,
  Lightbulb,
  Users,
  MessageSquare,
  Share2,
  BookOpen,
  PenTool,
  BarChart3,
  Shield,
  Layers,
  Sparkles,
  Compass,
  type LucideIcon,
} from "lucide-react";

export interface CommitteeIconDef {
  key: string;
  label: string;
  icon: LucideIcon;
}

export const COMMITTEE_ICONS: CommitteeIconDef[] = [
  { key: "code", label: "Yazılım", icon: Code2 },
  { key: "cpu", label: "Teknoloji / AI", icon: Cpu },
  { key: "database", label: "Veri Tabanı", icon: Database },
  { key: "chart", label: "Veri Analitiği", icon: BarChart3 },
  { key: "globe", label: "Web / Global", icon: Globe },
  { key: "megaphone", label: "Organizasyon", icon: Megaphone },
  { key: "calendar", label: "Etkinlik", icon: Calendar },
  { key: "palette", label: "Tasarım", icon: Palette },
  { key: "pentool", label: "Grafik / Çizim", icon: PenTool },
  { key: "camera", label: "Fotoğraf", icon: Camera },
  { key: "video", label: "Video / Medya", icon: Video },
  { key: "handshake", label: "Sponsorluk / İş Birliği", icon: Handshake },
  { key: "briefcase", label: "Kariyer", icon: Briefcase },
  { key: "award", label: "Başarı / Ödül", icon: Award },
  { key: "rocket", label: "Girişim / Hız", icon: Rocket },
  { key: "lightbulb", label: "Fikir / Ar-Ge", icon: Lightbulb },
  { key: "users", label: "Topluluk / Ekip", icon: Users },
  { key: "message", label: "İletişim", icon: MessageSquare },
  { key: "share", label: "Sosyal Medya", icon: Share2 },
  { key: "book", label: "Dergi / Yayın", icon: BookOpen },
  { key: "shield", label: "Siber Güvenlik", icon: Shield },
  { key: "layers", label: "Ürün / Sistem", icon: Layers },
  { key: "sparkles", label: "Kreatif", icon: Sparkles },
  { key: "compass", label: "Strateji / Vizyon", icon: Compass },
];

export function getCommitteeIcon(key: string): LucideIcon {
  return COMMITTEE_ICONS.find((i) => i.key === key)?.icon || Code2;
}
