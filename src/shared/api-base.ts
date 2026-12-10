// Public origin of the full-stack Nr8tr server. Empty means same origin.
// This is not a secret. NEXT_PUBLIC_ values are visible to every visitor.
// NEXT_PUBLIC_STUDIO_URL is an alias for NEXT_PUBLIC_APP_ORIGIN.

export function isPagesBuild(): boolean {
  return process.env.NEXT_PUBLIC_PAGES === "1";
}

function rawOrigin(): string {
  const app = process.env.NEXT_PUBLIC_APP_ORIGIN?.trim() ?? "";
  if (app) return app;
  return process.env.NEXT_PUBLIC_STUDIO_URL?.trim() ?? "";
}

export function appOrigin(): string {
  const raw = rawOrigin();
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.origin;
  } catch {
    return "";
  }
}

export function hasStudioOrigin(): boolean {
  return appOrigin().length > 0;
}

export function apiUrl(path: string): string {
  if (!path.startsWith("/")) return appOrigin();
  return `${appOrigin()}${path}`;
}

export function studioHref(path = "/app"): string {
  const origin = appOrigin();
  const next = path.startsWith("/") ? path : `/${path}`;
  return origin ? `${origin}${next}` : next;
}

export function followUrl(url: string): void {
  const link = document.createElement("a");
  link.href = url;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
