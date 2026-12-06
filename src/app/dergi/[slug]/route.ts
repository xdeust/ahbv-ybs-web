import { createServerSupabase } from "@/lib/supabase/server";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function getViewerUrl(rawUrl: string) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:") return null;

    if (url.hostname === "drive.google.com" || url.hostname === "www.drive.google.com") {
      const fileId =
        url.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)/)?.[1] ??
        url.searchParams.get("id");

      if (!fileId || !/^[A-Za-z0-9_-]+$/.test(fileId)) return null;
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }

    // Public direct PDF URLs (including Supabase Storage) can be embedded as-is.
    return url.toString();
  } catch {
    return null;
  }
}

function htmlResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cleanSlug = slug.replace(/\.pdf$/i, "");

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("magazines")
    .select("pdf_url")
    .eq("slug", cleanSlug)
    .single();

  if (!data?.pdf_url) {
    return Response.redirect(new URL("/dergi", request.url), 302);
  }

  const viewerUrl = getViewerUrl(data.pdf_url);
  if (!viewerUrl) {
    return htmlResponse(
      "<!doctype html><html lang=\"tr\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>PDF açılamadı</title><body style=\"font-family:system-ui,sans-serif;padding:2rem;color:#18181b\"><h1>PDF bağlantısı açılamadı</h1><p>Yönetim panelindeki PDF bağlantısını kontrol edip tekrar deneyin.</p><a href=\"/dergi\">Dergi sayfasına dön</a></body></html>",
      400,
    );
  }

  const safeViewerUrl = escapeHtml(viewerUrl);
  const html = `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#18181b" />
    <title>Dergi PDF Görüntüleyici</title>
    <style>
      * { box-sizing: border-box; }
      html, body { width: 100%; height: 100%; margin: 0; background: #18181b; }
      iframe { display: block; width: 100%; height: 100%; border: 0; background: #fff; }
    </style>
  </head>
  <body>
    <iframe src="${safeViewerUrl}" title="Dergi PDF görüntüleyici" allow="autoplay" allowfullscreen></iframe>
  </body>
</html>`;

  return htmlResponse(html);
}
