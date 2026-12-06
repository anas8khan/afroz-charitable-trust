import { DONATE_URL } from "../config";
import { findPost, formatDate, localize, posts, readMinutes, renderBody } from "../blog/utils";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";
import { asset, blogHref, homeHref } from "../routes";
import BlogCard from "../components/BlogCard";
import NotFoundPage from "./NotFoundPage";

function Article({ post }) {
  const { lang, t } = useLanguage();
  const p = localize(post, lang);
  useDocumentMeta(`${p.title} | ${t("Afroj Charitable Trust")}`, p.excerpt);
  const shareUrl = window.location.origin + blogHref(post.slug);
  const more = posts.filter((x) => x.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="page-hero page-hero--post">
        <div className="container article__container">
          <a href={blogHref()} className="page-hero__back">{t("← All articles")}</a>
          <span className={`tag tag--${post.tag}`}>{p.category}</span>
          <h1>{p.title}</h1>
          <p className="page-hero__meta">
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span aria-hidden="true">·</span>
            <span>
              {readMinutes(post)} {t("min read")}
            </span>
          </p>
        </div>
      </section>

      <article className="article">
        <div className="container article__container">
          <figure className="article__img">
            <img src={asset(post.image)} alt={p.imageAlt} />
          </figure>
          <p className="article__lead">{p.excerpt}</p>
          {/* Article text is written by trust admins in the CMS (repository write access required). */}
          <div className="article__body" dangerouslySetInnerHTML={{ __html: renderBody(p.body) }} />
          <div className="article__share">
            <span>{t("Share this story")}</span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              {t("Share on WhatsApp")}
            </a>
          </div>
          <aside className="article__cta">
            <div>
              <h3>{t("Help write the next story")}</h3>
              <p>{t("Partner with us under CSR or make a donation to fund free surgeries, screenings and relief in rural Jharkhand and Bihar.")}</p>
            </div>
            <div className="article__cta-actions">
              <a href={homeHref("#csr")} className="btn btn--primary">{t("Partner with Us")}</a>
              <a href={DONATE_URL} target="_blank" rel="noopener" className="btn btn--accent">{t("♥ Donate")}</a>
            </div>
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section blog-more">
          <div className="container">
            <h2 className="blog-more__title">{t("More articles")}</h2>
            <div className="post-grid">
              {more.map((x) => (
                <BlogCard key={x.slug} post={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default function PostPage({ slug }) {
  const post = findPost(slug);
  return post ? <Article post={post} /> : <NotFoundPage post />;
}
