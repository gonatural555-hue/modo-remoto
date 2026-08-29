export function getSiteUrl() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  const envUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "");
  const vercelUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : null;
  const baseUrl = siteUrl || envUrl || vercelUrl || "http://localhost:3000";
  return baseUrl.replace(/\/+$/, "");
}

export function toAbsoluteUrl(path: string) {
  if (!path) return getSiteUrl();
  if (path.startsWith("http")) return path;
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
