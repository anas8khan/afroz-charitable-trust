// Minimal path-based routing. Every page is a real URL (/, /blog/, /blog/<slug>/) served by its own
// static copy of index.html (see vite.config.js), so links are plain <a> tags with full page loads.
export const BASE = import.meta.env.BASE_URL;

export const asset = (path) => `${BASE}assets/${path}`;
export const blogHref = (slug) => (slug ? `${BASE}blog/${slug}/` : `${BASE}blog/`);

export function getRoute(pathname = window.location.pathname) {
  const rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, "");
  const parts = rel.replace(/index\.html$/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "blog" && parts.length === 1) return { name: "blog" };
  if (parts[0] === "blog" && parts.length === 2) return { name: "post", slug: decodeURIComponent(parts[1]) };
  return { name: "notFound" };
}

const ON_HOME = getRoute().name === "home";

// Link to a section of the home page: a plain "#hash" on the home page, a full URL elsewhere.
export const homeHref = (hash = "") => (ON_HOME ? hash || BASE : `${BASE}${hash}`);
