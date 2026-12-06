import { useT } from "../i18n/LanguageContext";
import Counter from "./Counter";

export default function Impact() {
  const t = useT();
  return (
    <section className="impact" id="impact">
      <div className="container">
        <div className="impact__grid">
          <div className="stat reveal">
            <span className="stat__icon">👁️</span>
            <p className="stat__num"><Counter value={74344} />+</p>
            <p className="stat__label">{t("Free cataract surgeries since 2013")}</p>
          </div>
          <div className="stat reveal">
            <span className="stat__icon">🩺</span>
            <p className="stat__num"><Counter value={6254} /></p>
            <p className="stat__label">{t("Free cataract surgeries in 2025–26")}</p>
          </div>
          <div className="stat reveal">
            <span className="stat__icon">🏥</span>
            <p className="stat__num"><Counter value={100000} />+</p>
            <p className="stat__label">{t("Patients served every year")}</p>
          </div>
          <div className="stat reveal">
            <span className="stat__icon">💚</span>
            <p className="stat__num"><Counter value={93} />%</p>
            <p className="stat__label">{t("Of all surgeries done free of cost")}</p>
          </div>
          <div className="stat reveal">
            <span className="stat__icon">🎒</span>
            <p className="stat__num"><Counter value={50000} />+</p>
            <p className="stat__label">{t("School children screened")}</p>
          </div>
          <div className="stat reveal">
            <span className="stat__icon">🌳</span>
            <p className="stat__num"><Counter value={10000} />+</p>
            <p className="stat__label">{t("Trees planted by patients")}</p>
          </div>
        </div>
        <p className="impact__note">
          {t("Source: trust and hospital records, 2025–26. Programme-wise data available on request.")}
        </p>
      </div>
    </section>
  );
}
