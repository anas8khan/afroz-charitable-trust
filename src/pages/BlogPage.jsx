import { posts } from "../blog/utils";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useT } from "../i18n/LanguageContext";
import BlogCard from "../components/BlogCard";

export default function BlogPage() {
  const t = useT();
  useDocumentMeta(
    `${t("Blog")} | ${t("Afroj Charitable Trust")}`,
    t("News from our hospital, camps and programmes in rural Jharkhand and Bihar.")
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t("Blog")}</p>
          <h1>{t("Stories and updates from the field")}</h1>
          <p className="page-hero__lead">{t("News from our hospital, camps and programmes in rural Jharkhand and Bihar.")}</p>
        </div>
      </section>
      <section className="section blog-list">
        <div className="container">
          <div className="post-grid">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
