/**
 * API base for the Python FastAPI backend.
 * In the browser we use Next.js rewrites (/backend-api → localhost:8000).
 * Set NEXT_PUBLIC_API_URL to override (e.g. production API URL).
 */
export function apiUrl(path) {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "/backend-api";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
