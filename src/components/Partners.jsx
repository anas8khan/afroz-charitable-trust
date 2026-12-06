import { useT } from "../i18n/LanguageContext";

export default function Partners() {
  const t = useT();
  return (
    <section className="partners">
      <div className="container">
        <p className="eyebrow center reveal">{t("Partners & Supporters")}</p>
        <div className="logos reveal">
          <div className="logo-card">
            <strong>{t("DBCS · NPCBVI")}</strong>
            <span>{t("District Blindness Control Society")}</span>
          </div>
          <div className="logo-card"><strong>{t("Ayushman Bharat")}</strong><span>{t("Empanelled hospital")}</span></div>
          <div className="logo-card">
            <strong>{t("Dristy Eye Hospital")}</strong>
            <span>{t("Clinical unit of the trust")}</span>
          </div>
          <div className="logo-card logo-card--cta">
            <strong>{t("Your Company")}</strong>
            <span>{t("Become a CSR partner")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
