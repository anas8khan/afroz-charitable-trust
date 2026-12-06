import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";
import Counter from "./Counter";

export default function Hero() {
  const t = useT();
  return (
    <section className="hero">
      <img className="hero__bg" src={asset("img/hero.jpg")} alt={t("Patients and volunteers planting trees after free cataract surgery")} />
      <div className="hero__shade" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow"><span className="dot" />{t("Jharkhand & Bihar · Since 2013")}</p>
          <h1>
            {t("Small acts in every village,")}
            {" "}
            <span className="hl">{t("big changes")}</span>
            {" "}
            {t("in every life.")}
          </h1>
          <p className="hero__lead">
            <strong className="hero__tagline">{t("Restoring sight. Restoring independence. Strengthening communities.")}</strong>
            {" "}
            {t("Afroj Charitable Trust works with the poorest families of rural Jharkhand and Bihar — free cataract surgery and eye care at our own hospital, school eye screening, doorstep camps for the elderly and disabled, health check-up camps and free medicines, warm blankets in winter, tree plantation drives, and skills, literacy and legal-aid support for women and youth.")}
          </p>
          <div className="hero__actions">
            <a href="#csr" className="btn btn--accent btn--lg">{t("Partner under CSR")}</a>
            {" "}
            <a href="#proposal" className="btn btn--light btn--lg">{t("⬇ CSR Proposal")}</a>
          </div>
          <ul className="hero__badges">
            <li>{t("12A · 80G · CSR-1 registered")}</li>
            <li>{t("Schedule VII (i) · (ii) · (iii) · (iv) · (x)")}</li>
            <li>{t("DBCS partner · Ayushman Bharat empanelled")}</li>
          </ul>
        </div>
        <aside className="hero__card">
          <p className="hero__card-label">{t("Sight restored since 2013")}</p>
          <p className="hero__card-num"><Counter value={74344} />+</p>
          <p className="hero__card-sub">{t("free cataract surgeries")}</p>
          <div className="hero__card-row">
            <div><strong><Counter value={6254} /></strong><span>{t("free surgeries in 2025–26")}</span></div>
            <div><strong><Counter value={100000} />+</strong><span>{t("patients served every year")}</span></div>
          </div>
        </aside>
      </div>
    </section>
  );
}
