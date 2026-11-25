import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/queries";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default async function IletisimPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <PageHeader
        badge="Bize Ulaşın"
        title="İletişim"
        description="Sorularınız, sponsorluk ve iş birliği talepleriniz için bize e-posta üzerinden ulaşabilir veya topluluğumuza katılabilirsiniz."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Adres & E-posta */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-8 space-y-6 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900">İletişim Bilgileri</h2>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Adres</p>
                <p className="text-sm text-zinc-600 mt-0.5">{settings.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">E-posta</p>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm text-red-700 hover:underline mt-0.5 inline-block"
                >
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                Sosyal Medya
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-xl border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={settings.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-xl border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 flex items-center justify-center transition-colors"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-xl border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-700 flex items-center justify-center transition-colors"
                >
                  <YouTubeIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Topluluğumuza Katılmak İçin Tıklayın */}
          <div className="bg-gradient-to-br from-red-700 to-red-900 text-white rounded-2xl p-8 flex flex-col justify-between shadow-sm">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-wide">
                Üyelik
              </span>
              <h2 className="text-2xl font-bold">Aramıza Katılmak İster Misin?</h2>
              <p className="text-sm text-red-100 leading-relaxed">
                Komitelerimizde aktif rol almak, etkinliklerimizde görev üstlenmek ve AHBV YBS ailesinin bir parçası olmak için başvuru bağlantımıza tıklayabilirsin.
              </p>
            </div>

            <div className="pt-8">
              <a
                href={settings.join_link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-red-800 font-bold text-sm hover:bg-red-50 transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Topluluğumuza Katılmak İçin Tıklayın</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
