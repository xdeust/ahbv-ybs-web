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
  communityName: "HBV YBS",
  fullTitle: "HBV Üniversitesi Yönetim Bilişim Sistemleri Topluluğu",
  tagline: "HBV YBS Olarak Yönetim Bilişim Sistemleri Öğrencilerini Sektöre Hazırlıyoruz",
  address: "HBV Üniversitesi İİBF Fakültesi, Ankara",
  email: "hacibayramybs@gmail.com",
  joinLink: "https://docs.google.com/forms/d/e/1FAIpQLSfJCumHifGX-lL1m51H9q8A9OpTKMf6LrQVaQQn90iiin6upw/viewform",
  instagramUrl: "https://instagram.com/",
  linkedinUrl: "https://www.linkedin.com/company/ankara-hac%C4%B1-bayram-veli-%C3%BCniversitesi-y%C3%B6netim-bili%C5%9Fim-sistemleri-toplulu%C4%9Fu/home/",
  whatsappUrl: "https://chat.whatsapp.com/ClT5yMIL9WXDwX09g6pxl5",
  youtubeUrl: "https://youtube.com/",
};
