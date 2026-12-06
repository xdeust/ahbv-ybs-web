import PageHeader from "@/components/PageHeader";
import { getMagazines } from "@/lib/queries";
import MagazineReader from "@/components/MagazineReader";
import { getViewerUrl } from "@/lib/magazine-viewer";

export const dynamic = "force-dynamic";

export default async function DergiPage() {
  const magazines = await getMagazines();

  return (
    <div>
      <PageHeader
        badge="Yayınlar"
        title="HBV YBS Dergi"
        description="Topluluğumuz tarafından hazırlanan dergi sayılarına tıklayarak bu sayfada okuyabilirsiniz."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        {magazines.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-10 text-center text-sm text-zinc-500">
            Henüz yayınlanmış dergi sayısı bulunmuyor.
          </div>
        ) : (
          <MagazineReader issues={magazines.map(({ pdf_url, ...issue }) => ({
            ...issue,
            viewerUrl: getViewerUrl(pdf_url),
          }))} />
        )}
      </div>
    </div>
  );
}
