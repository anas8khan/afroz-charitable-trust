// Shared by the site (src/blog/posts.js) and the build (vite.config.js) – plain JS, no Vite-only APIs.
// Article files live in content/blog/<slug>.json and are edited through the admin panel (/admin/).

// Keys must match the `category` options in public/admin/config.yml.
export const CATEGORIES = {
  story: { tag: "health", en: "Story of change", hi: "बदलाव की कहानी" },
  hospital: { tag: "health", en: "Hospital", hi: "अस्पताल" },
  education: { tag: "edu", en: "Education", hi: "शिक्षा" },
  environment: { tag: "env", en: "Environment", hi: "पर्यावरण" },
  relief: { tag: "rural", en: "Relief & rural development", hi: "राहत और ग्रामीण विकास" },
  news: { tag: "rural", en: "News", hi: "समाचार" },
};

// "/assets/img/x.jpg" (as saved by the CMS) -> "img/x.jpg" (relative to public/assets, see asset() in routes.js)
const toAssetPath = (p) => String(p || "").trim().replace(/^\/+/, "").replace(/^assets\//, "");

export function normalizePost(slug, data = {}) {
  const cat = CATEGORIES[data.category] || CATEGORIES.news;
  const en = {
    category: cat.en,
    title: data.title || slug,
    excerpt: data.excerpt || "",
    imageAlt: data.imageAlt || "",
    body: data.body || "",
  };
  const h = data.hi || {};
  // Any Hindi field left empty falls back to the English text.
  const hi = {
    category: cat.hi,
    title: h.title || en.title,
    excerpt: h.excerpt || en.excerpt,
    imageAlt: h.imageAlt || en.imageAlt,
    body: h.body || en.body,
  };
  return {
    slug,
    date: String(data.date || "").slice(0, 10),
    published: data.published !== false,
    tag: cat.tag,
    image: toAssetPath(data.image) || "img/hero.jpg",
    en,
    hi,
  };
}

export const sortPosts = (list) => [...list].sort((a, b) => b.date.localeCompare(a.date));

export const slugFromPath = (file) =>
  file
    .split(/[\\/]/)
    .pop()
    .replace(/\.json$/, "");
