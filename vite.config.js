import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { normalizePost, slugFromPath } from "./src/blog/normalize.js";

const SITE_URL = "https://anas8khan.github.io/afroz-charitable-trust/";
const BLOG_DIR = path.resolve("content/blog");

const readPosts = () =>
  fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => normalizePost(slugFromPath(f), JSON.parse(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"))))
    .filter((p) => p.published);

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// GitHub Pages only serves files that exist, so write a copy of index.html for /blog/ and every
// /blog/<slug>/ (with its own title, description and preview image), plus 404.html for unknown URLs.
function staticPages() {
  let outDir;
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const page = (rel, { title, description, image }) => {
        let out = html
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${escapeHtml(description)}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escapeHtml(title)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escapeHtml(description)}`);
        if (image) out = out.replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}assets/${image}`);
        const file = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, out);
      };
      page("blog/index.html", {
        title: "Blog | Afroj Charitable Trust",
        description: "News from our hospital, camps and programmes in rural Jharkhand and Bihar.",
      });
      for (const post of readPosts()) {
        page(`blog/${post.slug}/index.html`, {
          title: `${post.en.title} | Afroj Charitable Trust`,
          description: post.en.excerpt,
          image: post.image,
        });
      }
      page("404.html", { title: "Page not found | Afroj Charitable Trust", description: "This page could not be found." });
    },
  };
}

// The dev server doesn't map /admin/ to public/admin/index.html (GitHub Pages and `vite preview` do), so do it here.
function adminIndexInDev() {
  return {
    name: "admin-index-in-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const base = server.config.base;
        if (req.url && /^\/admin\/?(\?.*)?$/.test(req.url.replace(base.slice(0, -1), ""))) {
          req.url = `${base}admin/index.html`;
        }
        next();
      });
    },
  };
}

// Served from https://anas8khan.github.io/afroz-charitable-trust/ – change `base` (and SITE_URL) for a custom domain.
export default defineConfig({
  plugins: [react(), staticPages(), adminIndexInDev()],
  base: "/afroz-charitable-trust/",
});
