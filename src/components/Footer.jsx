import { OFFICIAL_EMAIL } from "../config";
import { asset, blogHref, homeHref } from "../routes";
import { useT } from "../i18n/LanguageContext";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__logo">
            <img src={asset("logo.png")} alt={t("Afroj Charitable Trust – Small Act… Act Impact")} width="150" height="150" loading="lazy" />
          </div>
          <p>
            {t("Restoring sight. Restoring independence. Strengthening communities — in rural Jharkhand and Bihar since 2013.")}
          </p>
          <p className="footer__email">✉️ <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a></p>
          <SocialLinks className="social--footer" />
        </div>
        <div>
          <h4>{t("Our Work")}</h4>
          <a href={homeHref("#work")}>{t("Free Cataract Surgery")}</a>
          <a href={homeHref("#work")}>{t("School Eye Screening")}</a>
          <a href={homeHref("#work")}>{t("Doorstep Care Camps")}</a>
          <a href={homeHref("#work")}>{t("One Eye One Tree")}</a>
          <a href={homeHref("#work")}>{t("Blanket of Light Mission")}</a>
        </div>
        <div>
          <h4>{t("Get Involved")}</h4>
          <a href={homeHref("#csr")}>{t("CSR Partnership")}</a>
          <a href={homeHref("#donate")}>{t("Donate")}</a>
          <a href={homeHref("#donate")}>{t("Volunteer")}</a>
          <a href={homeHref("#transparency")}>{t("Transparency")}</a>
          <a href={blogHref()}>{t("Blog")}</a>
          <a href={homeHref("#contact")}>{t("Contact")}</a>
        </div>
        <div>
          <h4>{t("Registration")}</h4>
          <p className="small">
            {t("Regd. under Indian Trusts Act, 1882")}
            <br />
            {t("Reg. No. 10949/1310 · Est. 2013")}
            <br />
            {t("12A: AAFTA3488FE20219")}
            <br />
            {t("80G: AAFTA3488FF20217")}
            <br />
            {t("CSR-1: CSR00020786")}
            <br />
            {t("NGO Darpan: JH/2019/0222766")}
          </p>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>{t("© 2026 Afroj Charitable Trust. All rights reserved.")}</span>
        {" "}
        <span>
          {t("Clinical unit:")}
          {" "}
          <a href="https://www.dristyeyehospital.com/" target="_blank" rel="noopener">{t("Dristy Eye Hospital")}</a>
        </span>
      </div>
    </footer>
  );
}
