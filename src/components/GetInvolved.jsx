import { useT } from "../i18n/LanguageContext";

export default function GetInvolved() {
  const t = useT();
  return (
    <section className="section involve" id="donate">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Get Involved")}</p>
          <h2>{t("Everyone can help someone see again")}</h2>
        </div>
        <div className="involve__grid">
          <div className="involve__card reveal">
            <span className="involve__icon">🏢</span>
            <h3>{t("Corporates & Foundations")}</h3>
            <p>{t("Partner under CSR and fund a programme with full reporting.")}</p>
            <a href="#csr" className="btn btn--primary">{t("Partner with Us")}</a>
          </div>
          <div className="involve__card involve__card--donate reveal">
            <span className="involve__icon">♥</span>
            <h3>{t("Individual Donors")}</h3>
            <p>{t("Every contribution helps fund a surgery, spectacles or a warm blanket.")}</p>
            <p className="involve__tax">{t("✓ Tax benefit under Section 80G")}</p>
            <a href="https://razorpay.com/payment-button/pl_Qs6afCMOpSGgFo/view" target="_blank" rel="noopener" className="btn btn--accent">
              {t("Donate Now")}
            </a>
          </div>
          <div className="involve__card reveal">
            <span className="involve__icon">🙋</span>
            <h3>{t("Volunteer")}</h3>
            <p>{t("Join our village camps, school drives and tree plantations.")}</p>
            <a href="#contact" className="btn btn--outline">{t("Join Us")}</a>
          </div>
          <div className="involve__card reveal">
            <span className="involve__icon">📢</span>
            <h3>{t("Spread the Word")}</h3>
            <p>{t("Tell someone who needs eye care about our free camps and hospital.")}</p>
            <a href="https://wa.me/919006440240" target="_blank" rel="noopener" className="btn btn--outline">
              {t("Share on WhatsApp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
