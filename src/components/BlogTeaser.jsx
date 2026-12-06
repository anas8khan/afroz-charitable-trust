import { posts } from "../blog/utils";
import { blogHref } from "../routes";
import { useT } from "../i18n/LanguageContext";
import BlogCard from "./BlogCard";

// Home-page teaser: the three latest articles and a link to the full blog.
export default function BlogTeaser() {
  const t = useT();
  return (
    <section className="section blog-teaser" id="blog">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("From Our Blog")}</p>
          <h2>{t("News, stories and updates from the field")}</h2>
          <p>{t("Read about the people, programmes and progress behind the numbers.")}</p>
        </div>
        <div className="post-grid">
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="blog-teaser__more reveal">
          <a href={blogHref()} className="btn btn--outline btn--lg">
            {t("View all articles")}
          </a>
        </div>
      </div>
    </section>
  );
}
