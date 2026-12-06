export function getViewerUrl(rawUrl: string) {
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
