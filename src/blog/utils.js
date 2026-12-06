import { marked } from "marked";
import { normalizePost, slugFromPath, sortPosts } from "./normalize";
import { BASE } from "../routes";

// Every content/blog/*.json file is an article (managed through the admin panel at /admin/).
const files = import.meta.glob("../../content/blog/*.json", { eager: true, import: "default" });

export const posts = sortPosts(
  Object.entries(files)
    .map(([file, data]) => normalizePost(slugFromPath(file), data))
    .filter((p) => p.published)
);

export const findPost = (slug) => posts.find((p) => p.slug === slug);

export const localize = (post, lang) => ({ ...post, ...(post[lang] || post.en) });

export const formatDate = (iso, lang) => {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }).format(d);
};

export const readMinutes = (post) => Math.max(1, Math.round(post.en.body.split(/\s+/).filter(Boolean).length / 200));

// Article body (Markdown) -> HTML. Images inserted in the editor are saved as /assets/...; prefix the site base path.
export const renderBody = (markdown) =>
  marked.parse(markdown, { async: false }).replace(/(src|href)="\/assets\//g, `$1="${BASE}assets/`);
