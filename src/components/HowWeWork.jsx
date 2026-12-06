import { useT } from "../i18n/LanguageContext";

export default function HowWeWork() {
  const t = useT();
  return (
    <section className="section model">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("How We Work")}</p>
          <h2>{t("From the village to vision — and back to the village")}</h2>
          <p>{t("Our community-to-care pathway closes the full loop, so every rupee turns into a measurable outcome.")}</p>
        </div>
        <ol className="steps steps--six">
          <li className="step reveal">
            <span className="step__num">01</span>
            <span className="step__icon">📍</span>
            <h3>{t("Identify")}</h3>
            <p>
              {t("Volunteers, village camps and school screenings find people who would never come to a hospital on their own.")}
            </p>
          </li>
          <li className="step reveal">
            <span className="step__num">02</span>
            <span className="step__icon">🔍</span>
            <h3>{t("Screen")}</h3>
            <p>{t("Free eye check-ups in the village detect cataract and other conditions that need treatment.")}</p>
          </li>
          <li className="step reveal">
            <span className="step__num">03</span>
            <span className="step__icon">💬</span>
            <h3>{t("Counsel")}</h3>
            <p>
              {t("Patients and families are counselled to overcome the fear of surgery, and transport to the hospital is arranged.")}
            </p>
          </li>
          <li className="step reveal">
            <span className="step__num">04</span>
            <span className="step__icon">🏥</span>
            <h3>{t("Treat")}</h3>
            <p>{t("Free cataract surgery with a lens implant at Dristy Eye Hospital, along with medicines and spectacles.")}</p>
          </li>
          <li className="step reveal">
            <span className="step__num">05</span>
            <span className="step__icon">👓</span>
            <h3>{t("Follow up")}</h3>
            <p>{t("Post-operative check-ups make sure sight is not just restored, but stays restored.")}</p>
          </li>
          <li className="step reveal">
            <span className="step__num">06</span>
            <span className="step__icon">🤝</span>
            <h3>{t("Reconnect")}</h3>
            <p>{t("Successful patients and volunteers bring in the next unreached person — and every patient plants a tree.")}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
