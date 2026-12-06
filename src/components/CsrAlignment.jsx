import { useT } from "../i18n/LanguageContext";

export default function CsrAlignment() {
  const t = useT();
  return (
    <section className="section align">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("For CSR Committees")}</p>
          <h2>{t("Ready-made alignment with Schedule VII and the SDGs")}</h2>
          <p>
            {t("Choose a programme that fits your CSR policy. We provide the mapping, budgets and reports your board needs.")}
          </p>
        </div>
        <div className="table-wrap reveal">
          <table className="align__table">
            <thead><tr><th>{t("Programme")}</th><th>{t("Schedule VII (Companies Act, 2013)")}</th><th>{t("SDG")}</th></tr></thead>
            <tbody>
              <tr>
                <td>{t("Free Cataract Surgery")}</td>
                <td>{t("(i) Promoting health care, including preventive health care")}</td>
                <td><span className="sdg sdg--3">3</span>{" "}{t("Good Health")}</td>
              </tr>
              <tr>
                <td>{t("School Eye Screening")}</td>
                <td>{t("(ii) Promoting education")}</td>
                <td><span className="sdg sdg--4">4</span>{" "}{t("Quality Education")}</td>
              </tr>
              <tr>
                <td>{t("Doorstep Care Camps")}</td>
                <td>{t("(i) Health care · (x) Rural development projects")}</td>
                <td>
                  <span className="sdg sdg--3">3</span>
                  {" "}
                  {t("Good Health ·")}
                  {" "}
                  <span className="sdg sdg--10">10</span>
                  {" "}
                  {t("Reduced Inequality")}
                </td>
              </tr>
              <tr>
                <td>{t("Women & livelihoods")}</td>
                <td>{t("(ii) Vocational skills · (iii) Empowering women")}</td>
                <td>
                  <span className="sdg sdg--5">5</span>
                  {" "}
                  {t("Gender Equality ·")}
                  {" "}
                  <span className="sdg sdg--8">8</span>
                  {" "}
                  {t("Decent Work")}
                </td>
              </tr>
              <tr>
                <td>{t("One Eye One Tree · Save Environment")}</td>
                <td>{t("(iv) Environmental sustainability & ecological balance")}</td>
                <td>
                  <span className="sdg sdg--13">13</span>
                  {" "}
                  {t("Climate Action ·")}
                  {" "}
                  <span className="sdg sdg--15">15</span>
                  {" "}
                  {t("Life on Land")}
                </td>
              </tr>
              <tr>
                <td>{t("Blanket of Light Mission")}</td>
                <td>{t("(i) Eradicating hunger, poverty & malnutrition")}</td>
                <td><span className="sdg sdg--1">1</span>{" "}{t("No Poverty")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
