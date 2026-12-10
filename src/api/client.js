// All calls go to /api/v1. In dev, Vite proxies to Spring Boot.
// In production set VITE_API_BASE_URL (e.g. https://api.yourdomain.com).
const BASE = import.meta.env.VITE_API_BASE_URL ?? "";

async function get(path) {
  const res = await fetch(`${BASE}/api/v1${path}`);
  if (!res.ok) {
    const err = new Error(`Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const api = {
  groups: () => get("/groups"),
  group: (slug) => get(`/groups/${encodeURIComponent(slug)}`),
  character: (id) => get(`/characters/${id}`),
  charactersForGroups: (slugs) => get(`/characters?groups=${slugs.join(",")}`),
};
