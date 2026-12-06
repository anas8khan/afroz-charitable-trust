import { useT } from "../i18n/LanguageContext";

export default function Journey() {
  const t = useT();
  return (
    <section className="section journey" id="journey">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Our Journey")}</p>
          <h2>{t("From a village survey to 74,344+ restored sights")}</h2>
        </div>
        <ol className="zz">
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2011</span>
              <span className="zz__icon" aria-hidden="true">🔍</span>
              <h3>{t("The need is found")}</h3>
              <p>{t("A community group identifies more than 15,000 people with cataract in and around Chouparan.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2011–13</span>
              <span className="zz__icon" aria-hidden="true">🚑</span>
              <h3>{t("First surgeries")}</h3>
              <p>{t("Volunteers connect patients with free treatment at hospitals across the region.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2013</span>
              <span className="zz__icon" aria-hidden="true">🏛️</span>
              <h3>{t("Trust registered")}</h3>
              <p>
                {t("Afroj Charitable Trust is formally established (Reg. No. 10949/1310) and Doorstep Care Camps begin for the elderly and disabled.")}
              </p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">{t("Next")}</span>
              <span className="zz__icon" aria-hidden="true">🏥</span>
              <h3>{t("Our own hospital")}</h3>
              <p>{t("The trust builds Dristy Eye Hospital at Chouparan, with vision centres in Chatra and Koderma.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2015</span>
              <span className="zz__icon" aria-hidden="true">🎒</span>
              <h3>{t("School Eye Screening")}</h3>
              <p>{t("Free eye check-ups and spectacles for children in rural and urban schools.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2017</span>
              <span className="zz__icon" aria-hidden="true">🌳</span>
              <h3>{t("One Eye One Tree")}</h3>
              <p>{t("Every cataract surgery is now celebrated by planting a tree.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2018</span>
              <span className="zz__icon" aria-hidden="true">🌍</span>
              <h3>{t("Save Environment, Save Eyesight")}</h3>
              <p>{t("Tree-planting drives and awareness on how pollution and deforestation harm eye health.")}</p>
            </div>
          </li>
          <li className="zz__item reveal">
            <div className="zz__card">
              <span className="zz__year">2019</span>
              <span className="zz__icon" aria-hidden="true">🧣</span>
              <h3>{t("Blanket of Light Mission")}</h3>
              <p>{t("Warm blankets for patients and poor families every winter. The trust is also registered on NGO Darpan.")}</p>
            </div>
          </li>
          <li className="zz__item zz__item--now reveal">
            <div className="zz__card">
              <span className="zz__year">2025–26</span>
              <span className="zz__icon" aria-hidden="true">✅</span>
              <h3>{t("6,254 free surgeries")}</h3>
              <p>{t("6,724 surgeries in the year — 93% of them free of cost.")}</p>
            </div>
          </li>
          <li className="zz__item zz__item--goal reveal">
            <div className="zz__card">
              <span className="zz__year">{t("Goal")}</span>
              <span className="zz__icon" aria-hidden="true">🎯</span>
              <h3>{t("10,000 a year")}</h3>
              <p>{t("Free cataract surgeries every year, so no one in our districts stays blind from a curable cause.")}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
