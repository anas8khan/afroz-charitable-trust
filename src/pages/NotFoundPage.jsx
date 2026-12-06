import useDocumentMeta from "../hooks/useDocumentMeta";
import { useT } from "../i18n/LanguageContext";
import { blogHref, homeHref } from "../routes";

export default function NotFoundPage({ post = false }) {
  const t = useT();
  const title = post ? t("Article not found") : t("Page not found");
  useDocumentMeta(`${title} | ${t("Afroj Charitable Trust")}`);
  return (
    <section className="page-hero page-hero--center">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>{title}</h1>
        <p className="page-hero__lead">{t("The page you are looking for may have been moved or no longer exists.")}</p>
        <div className="page-hero__actions">
          <a href={homeHref("#top")} className="btn btn--accent btn--lg">{t("Go to the home page")}</a>
          <a href={blogHref()} className="btn btn--light btn--lg">{t("Read our blog")}</a>
        </div>
      </div>
    </section>
  );
}
