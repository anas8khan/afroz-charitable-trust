import { asset, blogHref } from "../routes";
import { formatDate, localize, readMinutes } from "../blog/utils";
import { useLanguage } from "../i18n/LanguageContext";

export default function BlogCard({ post }) {
  const { lang, t } = useLanguage();
  const p = localize(post, lang);
  const href = blogHref(post.slug);
  return (
    <article className="post-card reveal">
      <a href={href} className="post-card__img" tabIndex={-1} aria-hidden="true">
        <img src={asset(post.image)} alt="" loading="lazy" />
      </a>
      <div className="post-card__body">
        <span className={`tag tag--${post.tag}`}>{p.category}</span>
        <h3>
          <a href={href}>{p.title}</a>
        </h3>
        <p>{p.excerpt}</p>
        <div className="post-card__meta">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          <span>
            {readMinutes(post)} {t("min read")}
          </span>
        </div>
        <a href={href} className="link post-card__more">
          {t("Read more →")}
        </a>
      </div>
    </article>
  );
}
