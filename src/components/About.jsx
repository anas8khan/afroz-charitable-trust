import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";

export default function About() {
  const t = useT();
  return (
    <section className="section about" id="about">
      <div className="container split">
        <div className="about__media reveal reveal--left">
          <img className="about__img about__img--main" src={asset("img/drivers-camp-registration.jpg")} alt={t("Free eye check-up camp run by the trust")} loading="lazy" />
          {" "}
          <img className="about__img about__img--small" src={asset("img/hospital.jpg")} alt={t("Dristy Eye Hospital, Chouparan")} loading="lazy" />
          <div className="about__badge"><strong>2013</strong><span>{t("Serving Jharkhand & Bihar since")}</span></div>
        </div>
        <div className="reveal reveal--right">
          <p className="eyebrow">{t("Who We Are")}</p>
          <h2>{t("A community trust that grew out of one simple idea: no one should go blind because they are poor.")}</h2>
          <p>
            {t("Afroj Charitable Trust began in 2011, when a group of local volunteers in Chouparan identified more than 15,000 people living with cataract in the surrounding villages and started connecting them with free treatment at hospitals across the region. To give this work a permanent home, the trust was formally registered on 3 October 2013 under the Indian Trusts Act, 1882.")}
          </p>
          <p>
            {t("The trust then built")}
            {" "}
            <strong>{t("Dristy Eye Hospital")}</strong>
            {" "}
            {t("— its own fully-equipped eye hospital at Tajpur, Chouparan, with vision centres in Chatra and Koderma — and reaches deep into villages through camps, schools and doorstep care. Beyond eye care, we work for women, children, scheduled tribes, minorities, the differently-abled and the elderly.")}
          </p>
          <ul className="ticks">
            <li>{t("Own hospital with PHACO surgery, foldable IOLs and Nd:YAG laser")}</li>
            <li>{t("3 eye care centres: Chouparan, Chatra and Koderma")}</li>
            <li>{t("Supported by the District Blindness Control Society · Ayushman Bharat empanelled")}</li>
            <li>{t("Goal: 10,000 free cataract surgeries a year and no curable blindness in Hazaribagh, Chatra and Koderma")}</li>
          </ul>
          <div className="about__actions">
            <a href="#work" className="btn btn--primary">{t("See Our Work")}</a>
            {" "}
            <a href="https://www.dristyeyehospital.com/" target="_blank" rel="noopener" className="link">
              {t("Visit Dristy Eye Hospital →")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
