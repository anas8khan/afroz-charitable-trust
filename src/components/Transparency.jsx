import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";

export default function Transparency() {
  const t = useT();
  return (
    <section className="section transparency" id="transparency">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Transparency & Governance")}</p>
          <h2>{t("Every rupee accounted for")}</h2>
          <p>{t("We publish our statutory details so your due-diligence team can verify us quickly.")}</p>
        </div>
        <div className="gov">
          <div className="gov__facts reveal reveal--left">
            <h3>{t("Registration details")}</h3>
            <dl>
              <div><dt>{t("Legal name")}</dt><dd>{t("Afroj Charitable Trust")}</dd></div>
              <div><dt>{t("Type")}</dt><dd>{t("Public charitable trust")}</dd></div>
              <div><dt>{t("Registered under")}</dt><dd>{t("Indian Trusts Act, 1882")}</dd></div>
              <div><dt>{t("Registration No.")}</dt><dd>{t("10949/1310 · dated 03-10-2013")}</dd></div>
              <div>
                <dt>{t("Registered office")}</dt>
                <dd>{t("Vill. Marheri, PO+PS Chouparan, Dist. Hazaribagh, Jharkhand – 825406")}</dd>
              </div>
              <div><dt>{t("12A")}</dt><dd>{t("AAFTA3488FE20219")}</dd></div>
              <div><dt>{t("80G")}</dt><dd>{t("AAFTA3488FF20217")}</dd></div>
              <div><dt>{t("CSR-1 (MCA)")}</dt><dd>{t("CSR00020786")}</dd></div>
              <div><dt>{t("NGO Darpan ID")}</dt><dd>{t("JH/2019/0222766")}</dd></div>
              <div><dt>{t("Accounts")}</dt><dd>{t("Audited every year by independent Chartered Accountants")}</dd></div>
            </dl>
          </div>
          <div className="gov__side">
            <div className="funds reveal reveal--right">
              <h3>{t("How we use funds")}</h3>
              <div className="funds__highlight">
                <strong>{t("₹3.3 crore")}</strong>
                <span>
                  {t("spent on charitable work in FY 2023–24 — over 90% of it directly on hospital and patient care (audited accounts)")}
                </span>
              </div>
              <ul>
                <li><span>👁️</span>{t("Free and subsidised treatment for the underprivileged — surgeries and follow-ups")}</li>
                <li><span>💊</span>{t("Health check-up camps, free medicines and awareness drives")}</li>
                <li><span>👩</span>{t("Training and jobs for women in healthcare and community work")}</li>
                <li><span>🛠️</span>{t("Skill development and employment in rural areas")}</li>
              </ul>
            </div>
            <div className="docs reveal reveal--right">
              <h3>{t("Documents on request")}</h3>
              <p>
                {t("Trust deed · 12A & 80G certificates · CSR-1 · PAN · Audited financials (FY 2021–22 to 2023–24) · Impact reports")}
              </p>
              <a href="#contact" className="link">{t("Request documents →")}</a>
            </div>
          </div>
        </div>
        <h3 className="gov__subhead reveal">{t("Compliance & approvals")}</h3>
        <ul className="compliance reveal">
          <li><span>🏥</span>{t("Clinical establishment registration")}</li>
          <li><span>♻️</span>{t("Biomedical waste managed via a Pollution Control Board-registered agency")}</li>
          <li><span>🧯</span>{t("Fire safety approval")}</li>
          <li><span>🤝</span>{t("District Blindness Control Society (NPCBVI) support")}</li>
          <li><span>🛡️</span>{t("Ayushman Bharat empanelled")}</li>
        </ul>
        <div className="leaders">
          <div className="leader reveal">
            <img src={asset("img/founder.jpg")} alt={t("Md Imran Khan")} loading="lazy" />
            <div>
              <h3>{t("Md Imran Khan")}</h3>
              <p className="leader__role">{t("Founder · Secretary & Trustee")}</p>
              <p>
                {t("The visionary behind the trust and Dristy Eye Hospital, dedicated to making quality eye care affordable for every rural family. Under his leadership the hospital performed 6,254 free cataract surgeries in 2025–26 and is working towards 10,000 a year.")}
              </p>
            </div>
          </div>
          <div className="leader reveal">
            <img src={asset("img/trustee-nasreen.jpg")} alt={t("Nasreen Farha Khan")} loading="lazy" />
            <div>
              <h3>{t("Nasreen Farha Khan")}</h3>
              <p className="leader__role">{t("Trustee & Director")}</p>
              <p>
                {t("Provides strategic guidance and shapes the policies and initiatives that drive the trust's mission of exceptional, compassionate care for the community.")}
              </p>
            </div>
          </div>
        </div>
        <p className="disclosure reveal">
          {t("Dristy Eye Hospital is a unit of Afroj Charitable Trust. In 2025–26, 6,254 of its 6,724 surgeries (93%) were free of cost. Trust funds are used only for programme and patient care.")}
        </p>
      </div>
    </section>
  );
}
