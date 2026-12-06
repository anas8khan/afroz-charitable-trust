import { OFFICIAL_EMAIL, PHONE } from "../config";
import { useLanguage } from "../i18n/LanguageContext";
import SocialLinks from "./SocialLinks";

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__facts">
          <li>{t("Regd. under Indian Trusts Act, 1882")}</li>
          <li>{t("Reg. No. 10949/1310")}</li>
          <li>{t("12A & 80G registered")}</li>
          <li>{t("CSR-1: CSR00020786")}</li>
        </ul>
        <div className="topbar__actions">
          <a href={`mailto:${OFFICIAL_EMAIL}`} className="topbar__email">{OFFICIAL_EMAIL}</a>
          <a href={PHONE.href} className="topbar__phone">{PHONE.label}</a>
          <SocialLinks className="social--topbar" />
          <div className="lang" role="group" aria-label={t("Language")}>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "hi"} onClick={() => setLang("hi")} lang="hi">
              हिंदी
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
