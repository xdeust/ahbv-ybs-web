import PageHeader from "@/components/PageHeader";

export default function GizlilikPolitikasiPage() {
  return (
    <div>
      <PageHeader
        badge="Yasal"
        title="Gizlilik Politikası"
        description="AHBV Üniversitesi Yönetim Bilişim Sistemleri Topluluğu web sitesi gizlilik ve veri koruma esasları."
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-zinc-600 text-sm leading-relaxed space-y-4">
        <p>
          Bu platform üzerinden mezun ve proje başvuruları kapsamında paylaşılan bilgiler yalnızca AHBV YBS Topluluğu moderatörlerinin onayı sonrasında ilgili vitrin sayfalarında yayınlanmak amacıyla işlenir.
        </p>
        <p>
          Bilgilerinizin güncellenmesini veya kaldırılmasını talep etmek için iletişim sayfamızdaki e-posta adresi üzerinden topluluk yönetimiyle iletişime geçebilirsiniz.
        </p>
      </div>
    </div>
  );
}
