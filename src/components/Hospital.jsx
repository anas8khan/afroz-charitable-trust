import { useT } from "../i18n/LanguageContext";
import Counter from "./Counter";

export default function Hospital() {
  const t = useT();
  return (
    <section className="section hospital" id="hospital">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Dristy Eye Hospital")}</p>
          <h2>{t("Free care, at a standard you would want for your own family")}</h2>
          <p>
            {t("The trust's own hospital at Tajpur, Chouparan follows standardised clinical protocols and infection-prevention practices aligned with government and WHO norms.")}
          </p>
        </div>
        <div className="quality">
          <div className="quality__item reveal">
            <p className="quality__num"><Counter value={98} />%</p>
            <p className="quality__label">{t("Cataract surgeries with a lens implant (IOL)")}</p>
          </div>
          <div className="quality__item reveal">
            <p className="quality__num"><Counter value={100} />%</p>
            <p className="quality__label">{t("Modern SICS or PHACO technique")}</p>
          </div>
          <div className="quality__item reveal">
            <p className="quality__num">0.5%</p>
            <p className="quality__label">{t("Posterior capsule rupture rate")}</p>
          </div>
          <div className="quality__item reveal">
            <p className="quality__num">~0.01%</p>
            <p className="quality__label">{t("Post-operative infection rate")}</p>
          </div>
        </div>
        <p className="impact__note">{t("Clinical quality indicators, 2025–26.")}</p>
        <div className="hospital__grid">
          <div className="hospital__card reveal reveal--left">
            <h3>{t("Services")}</h3>
            <ul className="chips">
              <li>{t("PHACO with foldable IOL")}</li>
              <li>{t("Nd:YAG laser for PCO")}</li>
              <li>{t("Glaucoma care")}</li>
              <li>{t("Squint care")}</li>
              <li>{t("Vitreo-retina")}</li>
              <li>{t("Uvea clinic")}</li>
              <li>{t("Ultrasound B-scan")}</li>
              <li>{t("Indirect ophthalmoscopy")}</li>
              <li>{t("DCR / DCT surgery")}</li>
              <li>{t("Removal of glasses")}</li>
              <li>{t("Refraction & contact lenses")}</li>
              <li>{t("Eye exercise")}</li>
            </ul>
            <p className="hospital__extra">
              {t("Also: in-patient wards, optical shop, ambulance, and a vision centre in Koderma.")}
            </p>
          </div>
          <div className="hospital__card reveal reveal--right">
            <h3>{t("Medical team")}</h3>
            <ul className="team">
              <li>
                <span className="team__av">{t("CD")}</span>
                <div>
                  <strong>{t("Dr. Chandan Bihari Dixit")}</strong>
                  <span>{t("MBBS, MS · Full-time resident surgeon")}</span>
                </div>
              </li>
              <li>
                <span className="team__av">{t("SM")}</span>
                <div><strong>{t("Dr. Sajid Murtuza")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
              <li>
                <span className="team__av">{t("SK")}</span>
                <div><strong>{t("Dr. Sudhanshu Kumar")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
              <li>
                <span className="team__av">{t("RK")}</span>
                <div><strong>{t("Dr. Ranjan Kumar")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
              <li>
                <span className="team__av">{t("SM")}</span>
                <div><strong>{t("Dr. Subrata Mukharjee")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
              <li>
                <span className="team__av">{t("DK")}</span>
                <div><strong>{t("Dr. Deepak Kumar")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
              <li>
                <span className="team__av">{t("JI")}</span>
                <div><strong>{t("Dr. Jawed Iqbal")}</strong><span>{t("MBBS, MS · Visiting surgeon")}</span></div>
              </li>
            </ul>
            <p className="hospital__extra">
              {t("A young team of local staff, mostly aged 21–30 — supported by the planned Dristy Institute of Paramedical and Vision Science.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
