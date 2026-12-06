import { useT } from "../i18n/LanguageContext";

export default function CsrPartnership() {
  const t = useT();
  return (
    <section className="section csr" id="csr">
      <div className="container">
        <div className="section__head section__head--light reveal">
          <p className="eyebrow">{t("Partner With Us")}</p>
          <h2>{t("Make your CSR count where it matters most")}</h2>
          <p>
            {t("Fund a proven programme with a clear cost per beneficiary, complete transparency and on-ground impact you can see for yourself.")}
          </p>
        </div>
        <div className="gap reveal">
          <div className="gap__text">
            <h3>{t("Help us close the gap")}</h3>
            <p>
              {t("In 2025–26 we gave free cataract surgery to 6,254 people. Our goal is 10,000 every year — the remaining 3,746 people are still waiting for someone to fund their surgery.")}
            </p>
          </div>
          <div className="gap__meter">
            <div className="gap__labels">
              <span><strong>6,254</strong>{" "}{t("done")}</span>
              <span>{t("Goal")}{" "}<strong>10,000</strong></span>
            </div>
            <div className="gap__bar" role="progressbar" aria-valuemin="0" aria-valuemax="10000" aria-valuenow="6254" aria-label={t("Free cataract surgeries in 2025–26 against the yearly goal")}>
              <span style={{ "--w": "62.5%" }} />
            </div>
            <p className="gap__note">{t("63% of the yearly goal reached")}</p>
          </div>
        </div>
        <div className="why">
          <div className="why__item reveal">
            <span>🏥</span>
            <h3>{t("Own hospital, end-to-end")}</h3>
            <p>
              {t("Funds go to surgeries in our own facility — not to middlemen. Every patient is tracked from camp to follow-up.")}
            </p>
          </div>
          <div className="why__item reveal">
            <span>📊</span>
            <h3>{t("Measurable outcomes")}</h3>
            <p>{t("Patient-level records, before/after vision data, photos and quarterly progress reports.")}</p>
          </div>
          <div className="why__item reveal">
            <span>🤝</span>
            <h3>{t("Government-trusted")}</h3>
            <p>{t("Supported by the District Blindness Control Society (NPCBVI) and empanelled under Ayushman Bharat.")}</p>
          </div>
          <div className="why__item reveal">
            <span>📍</span>
            <h3>{t("Under-served districts")}</h3>
            <p>{t("Deep rural and tribal reach across 10 districts of Jharkhand and Bihar — where help is needed most.")}</p>
          </div>
          <div className="why__item reveal">
            <span>🙋</span>
            <h3>{t("Employee volunteering")}</h3>
            <p>{t("Your teams can join camps, school screenings and tree drives on the ground.")}</p>
          </div>
          <div className="why__item reveal">
            <span>📣</span>
            <h3>{t("Visibility & recognition")}</h3>
            <p>{t("Co-branded camps, impact stories and media coverage for your brand.")}</p>
          </div>
        </div>
        <h3 className="subhead reveal">{t("Ways to partner")}</h3>
        <div className="tiers tiers--six">
          <div className="tier tier--featured reveal">
            <span className="tier__ribbon">{t("Highest impact")}</span>
            {" "}
            <span className="tier__icon">👁️</span>
            <h4>{t("Restore 100 Sights")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Per 100 surgeries")}</strong>
              <small>{t("Scalable to 1,000+ patients")}</small>
            </p>
            <ul>
              <li>{t("100 free cataract surgeries")}</li>
              <li>{t("Transport, medicines & follow-up")}</li>
              <li>{t("A tree planted for every patient")}</li>
              <li>{t("Patient-level outcome report")}</li>
            </ul>
            <a href="#contact" className="btn btn--primary">{t("Enquire")}</a>
          </div>
          <div className="tier reveal">
            <span className="tier__icon">⛺</span>
            <h4>{t("Sponsor Village Screening Camps")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Per camp series")}</strong>
              <small>{t("One block to a whole district")}</small>
            </p>
            <ul>
              <li>{t("Screening camps in unreached villages")}</li>
              <li>{t("Patient transport & referral")}</li>
              <li>{t("Free spectacles")}</li>
            </ul>
            <a href="#contact" className="btn btn--outline">{t("Enquire")}</a>
          </div>
          <div className="tier reveal">
            <span className="tier__icon">🎒</span>
            <h4>{t("Sponsor a School Drive")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Per school cluster")}</strong>
              <small>{t("Any number of schools")}</small>
            </p>
            <ul>
              <li>{t("Screening for a cluster of schools")}</li>
              <li>{t("Free spectacles for every child in need")}</li>
              <li>{t("School-wise report")}</li>
            </ul>
            <a href="#contact" className="btn btn--outline">{t("Enquire")}</a>
          </div>
          <div className="tier reveal">
            <span className="tier__icon">🔬</span>
            <h4>{t("Equip the Hospital")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Per equipment project")}</strong>
              <small>{t("Based on the hospital's needs list")}</small>
            </p>
            <ul>
              <li>{t("Surgical equipment & infrastructure")}</li>
              <li>{t("Medicines & consumables")}</li>
              <li>{t("Equipment-wise utilisation report")}</li>
            </ul>
            <a href="#contact" className="btn btn--outline">{t("Enquire")}</a>
          </div>
          <div className="tier reveal">
            <span className="tier__icon">🎓</span>
            <h4>{t("Build the Dristy Institute of Paramedical and Vision Science")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Capital project")}</strong>
              <small>{t("Single or multi-year support")}</small>
            </p>
            <ul>
              <li>{t("Train local youth as eye-care staff")}</li>
              <li>{t("Skills, jobs and quality care")}</li>
              <li>{t("Training & placement report")}</li>
            </ul>
            <a href="#contact" className="btn btn--outline">{t("Enquire")}</a>
          </div>
          <div className="tier reveal">
            <span className="tier__icon">🌳</span>
            <h4>{t("Green & Warm Drive")}</h4>
            <p className="tier__unit">
              <span>{t("Funding unit")}</span>
              <strong>{t("Per seasonal drive")}</strong>
              <small>{t("Plantation or winter relief")}</small>
            </p>
            <ul>
              <li>{t("Tree plantation drive")}</li>
              <li>{t("Winter blanket distribution")}</li>
              <li>{t("Employee volunteering day")}</li>
            </ul>
            <a href="#contact" className="btn btn--outline">{t("Enquire")}</a>
          </div>
        </div>
        <p className="tiers__note reveal">
          {t("Every option is scalable. Budget, cost per beneficiary and KPIs are worked out with your CSR team and shared in a detailed project proposal.")}
        </p>
        <h3 className="subhead reveal">{t("How a partnership works")}</h3>
        <ol className="process reveal">
          <li><strong>{t("Connect")}</strong><span>{t("Intro call & field visit")}</span></li>
          <li><strong>{t("Propose")}</strong><span>{t("Project, budget & KPIs")}</span></li>
          <li><strong>{t("Agree")}</strong><span>{t("Due diligence & MoU")}</span></li>
          <li><strong>{t("Implement")}</strong><span>{t("Camps, surgeries, monitoring")}</span></li>
          <li><strong>{t("Report")}</strong><span>{t("Utilisation certificate & impact report")}</span></li>
        </ol>
        <h3 className="subhead reveal">{t("Our 2026–2030 roadmap")}</h3>
        <ul className="roadmap reveal">
          <li><span>👁️</span>{t("Free cataract care at scale")}</li>
          <li><span>📍</span>{t("Deeper village outreach")}</li>
          <li><span>✅</span>{t("Clinical quality")}</li>
          <li><span>🎓</span>{t("People & training")}</li>
          <li><span>🏗️</span>{t("Infrastructure")}</li>
          <li><span>🤝</span>{t("Partnerships")}</li>
          <li><span>📊</span>{t("Data & reporting")}</li>
        </ul>
        <div className="proposal reveal" id="proposal">
          <div>
            <h3>{t("Get our CSR Proposal Kit")}</h3>
            <p>{t("Programme brief, budgets, registration certificates and impact data — in one PDF for your CSR committee.")}</p>
          </div>
          <a href="#contact" className="btn btn--accent btn--lg">{t("Request Proposal")}</a>
        </div>
      </div>
    </section>
  );
}
