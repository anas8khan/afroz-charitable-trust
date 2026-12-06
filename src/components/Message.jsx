import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";

export default function Message() {
  const t = useT();
  return (
    <section className="section message">
      <div className="container message__inner reveal">
        <img className="message__photo" src={asset("img/founder.jpg")} alt={t("Md. Imran Khan, Secretary and Trustee")} loading="lazy" />
        <div>
          <p className="eyebrow">{t("From the Secretary's Desk")}</p>
          <h2>{t("Treatment is a pathway back to independence and dignity.")}</h2>
          <p>
            {t("In rural Jharkhand and Bihar, losing sight often means losing work, income and a place in the family. Md. Imran Khan believes camps, free spectacles, free medicines and awareness drives can give that independence back.")}
          </p>
          <p>
            {t("Outreach today runs not only through village heads but through ordinary villagers and successful patients themselves. The ambition is to become a model eye-care institution for the region.")}
          </p>
          <p className="message__sign">
            <strong>{t("Md. Imran Khan")}</strong>
            <span>{t("Secretary & Trustee, Afroj Charitable Trust")}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
