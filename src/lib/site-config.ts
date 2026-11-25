export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Anasayfa", href: "/" },
  { label: "Biz Kimiz", href: "/biz-kimiz" },
  { label: "Faaliyetlerimiz", href: "/faaliyetlerimiz" },
  { label: "Projeler", href: "/projeler" },
  { label: "Dergi", href: "/dergi" },
  { label: "Mezunlar", href: "/mezunlar" },
  { label: "İletişim", href: "/iletisim" },
];

export const DEFAULT_SITE_SETTINGS = {
  communityName: "AHBV YBS",
  fullTitle: "AHBV Üniversitesi Yönetim Bilişim Sistemleri Topluluğu",
  tagline: "AHBV YBS Olarak Yönetim Bilişim Sistemleri Öğrencilerini Sektöre Hazırlıyoruz",
  address: "AHBV Üniversitesi İİBF Fakültesi, Ankara",
  email: "iletisim@ahbvybs.org",
  joinLink: "https://forms.gle/",
  instagramUrl: "https://instagram.com/",
  linkedinUrl: "https://linkedin.com/",
  whatsappUrl: "https://whatsapp.com/",
  youtubeUrl: "https://youtube.com/",
};
