import "server-only";

export function feedbackRequest(query: Record<string, string>, init: RequestInit = {}) {
  const endpoint = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!endpoint || !key) throw new Error("Feedback database is not configured");

  const url = new URL("/rest/v1/feedback", endpoint);
  if (url.protocol !== "https:") throw new Error("Database requires HTTPS");
  url.search = new URLSearchParams(query).toString();
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  if (!key.startsWith("sb_secret_")) headers.set("Authorization", "Bearer " + key);
  headers.set("Content-Type", "application/json");
  return fetch(url, {
    ...init,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
}
