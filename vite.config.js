import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { normalizePost, slugFromPath } from "./src/blog/normalize.js";

const SITE_URL = "https://afrojcharitabletrust.org/";
const BLOG_DIR = path.resolve("content/blog");

const readPosts = () =>
  fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => normalizePost(slugFromPath(f), JSON.parse(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"))))
    .filter((p) => p.published);

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Replace the content="…" of a <meta> tag identified by name= or property=.
const setMeta = (html, attr, key, value) => html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*`), `$1${escapeHtml(value)}`);

// GitHub Pages only serves files that exist, so write a copy of index.html for /blog/ and every
// /blog/<slug>/ (each with its own title, description, canonical URL, share image and structured data),
// plus 404.html for unknown URLs and sitemap.xml for search engines.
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
      const page = (rel, { url, title, description, image, imageAlt, noindex, jsonLd, type = "website" }) => {
        let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
        for (const [attr, key, value] of [
          ["name", "description", description],
          ["property", "og:type", type],
          ["property", "og:url", url],
          ["property", "og:title", title],
          ["property", "og:description", description],
          ["name", "twitter:title", title],
          ["name", "twitter:description", description],
        ]) out = setMeta(out, attr, key, value);
        out = out.replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`).replace(/<link rel="alternate" hreflang[^>]*>\s*/g, "");
        if (image) {
          for (const [attr, key] of [["property", "og:image"], ["name", "twitter:image"]]) out = setMeta(out, attr, key, `${SITE_URL}assets/${image}`);
          out = out.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "");
          out = setMeta(out, "property", "og:image:alt", imageAlt || title);
        }
        if (noindex) out = setMeta(out, "name", "robots", "noindex, follow");
        if (jsonLd) out = out.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n</head>`);
        const file = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, out);
      };

      const posts = readPosts().sort((a, b) => b.date.localeCompare(a.date));
      const blogUrl = `${SITE_URL}blog/`;
      page("blog/index.html", {
        url: blogUrl,
        title: "Blog – Stories & Updates | Afroj Charitable Trust",
        description: "News, patient stories and updates from Afroj Charitable Trust's free eye hospital, village camps and programmes in rural Jharkhand and Bihar.",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Afroj Charitable Trust Blog",
          url: blogUrl,
          publisher: { "@id": `${SITE_URL}#org` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.en.title, url: `${blogUrl}${p.slug}/`, datePublished: p.date })),
        },
      });
      for (const post of posts) {
        const url = `${blogUrl}${post.slug}/`;
        page(`blog/${post.slug}/index.html`, {
          url,
          type: "article",
          title: `${post.en.title} | Afroj Charitable Trust`,
          description: post.en.excerpt,
          image: post.image,
          imageAlt: post.en.imageAlt,
          jsonLd: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                headline: post.en.title,
                description: post.en.excerpt,
                image: `${SITE_URL}assets/${post.image}`,
                datePublished: post.date,
                dateModified: post.date,
                inLanguage: "en-IN",
                mainEntityOfPage: url,
                author: { "@type": "Organization", name: "Afroj Charitable Trust", url: SITE_URL },
                publisher: { "@type": "Organization", name: "Afroj Charitable Trust", logo: { "@type": "ImageObject", url: `${SITE_URL}assets/logo.png` } },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
                  { "@type": "ListItem", position: 3, name: post.en.title, item: url },
                ],
              },
            ],
          },
        });
      }
      page("404.html", { url: SITE_URL, title: "Page not found | Afroj Charitable Trust", description: "This page could not be found.", noindex: true });

      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        { loc: SITE_URL, lastmod: today, priority: "1.0", changefreq: "weekly" },
        { loc: blogUrl, lastmod: posts[0]?.date || today, priority: "0.8", changefreq: "weekly" },
        ...posts.map((p) => ({ loc: `${blogUrl}${p.slug}/`, lastmod: p.date, priority: "0.6", changefreq: "monthly" })),
      ];
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`)
          .join("\n")}\n</urlset>\n`
      );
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

// Served from the custom domain https://afrojcharitabletrust.org/ (GitHub Pages), so the site lives at the root.
export default defineConfig({
  plugins: [react(), staticPages(), adminIndexInDev()],
  base: "/",
});
