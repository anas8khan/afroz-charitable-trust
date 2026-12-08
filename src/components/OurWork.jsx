import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";

export default function OurWork() {
  const t = useT();
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Our Work")}</p>
          <h2>{t("Programmes that change lives on the ground")}</h2>
          <p>{t("Each programme is running today, has a track record, and can be scaled with CSR support.")}</p>
        </div>
        <div className="programs">
          <article className="program program--featured reveal">
            <div className="program__img">
              <img src={asset("img/care-2.jpg")} alt={t("Patients after free cataract surgery at Dristy Eye Hospital")} loading="lazy" />
              <span className="program__since">{t("Core programme")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--health">{t("Health · Schedule VII (i)")}</span>
              <h3>{t("Free Cataract Surgery")}</h3>
              <p>
                {t("Cataract is the leading cause of avoidable blindness. We perform free sight-restoring surgeries for poor patients — modern SICS or PHACO with a lens implant — including transport, medicines and follow-up.")}
              </p>
              <div className="program__metric">
                <strong>6,254</strong>
                <span>{t("free surgeries in 2025–26 · goal 10,000 a year")}</span>
              </div>
            </div>
          </article>
          <article className="program reveal">
            <div className="program__img">
              <img src={asset("img/school-1.jpg")} alt={t("Eye screening in a village school")} loading="lazy" />
              <span className="program__since">{t("Since 2015")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--edu">{t("Education · Schedule VII (ii)")}</span>
              <h3>{t("School Eye Screening")}</h3>
              <p>
                {t("Free eye check-ups and spectacles in rural and urban schools, so no child falls behind because they cannot see the blackboard.")}
              </p>
              <div className="program__metric"><strong>50,000+</strong><span>{t("students screened")}</span></div>
            </div>
          </article>
          <article className="program reveal">
            <div className="program__img">
              <img src={asset("img/camp-1.jpg")} alt={t("Doorstep eye camp for elderly villagers")} loading="lazy" />
              <span className="program__since">{t("Since 2013")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--rural">{t("Rural Development · Schedule VII (x)")}</span>
              <h3>{t("Doorstep Care Camps")}</h3>
              <p>
                {t("Eye check-ups at the homes of senior citizens and differently-abled people who cannot travel, with free lenses and referral for surgery.")}
              </p>
              <div className="program__metric"><strong>15,000+</strong><span>{t("people · 50+ villages")}</span></div>
            </div>
          </article>
          <article className="program reveal">
            <div className="program__img">
              <img src={asset("img/tree-1.jpg")} alt={t("Patients planting trees under One Eye One Tree")} loading="lazy" />
              <span className="program__since">{t("Since 2017")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--env">{t("Environment · Schedule VII (iv)")}</span>
              <h3>{t("One Eye One Tree")}</h3>
              <p>
                {t("Every successful cataract surgery is celebrated by planting a tree — creating a living, growing record of restored sight.")}
              </p>
              <div className="program__metric"><strong>10,000+</strong><span>{t("trees planted")}</span></div>
            </div>
          </article>
          <article className="program reveal">
            <div className="program__img">
              <img src={asset("img/blanket-1.jpg")} alt={t("Blanket distribution during winter")} loading="lazy" />
              <span className="program__since">{t("Since 2019")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--rural">{t("Poverty Relief · Schedule VII (i)")}</span>
              <h3>{t("Blanket of Light Mission")}</h3>
              <p>
                {t("Warm blankets for patients and poor families during harsh winters in Jharkhand and Bihar — care that goes beyond the eyes.")}
              </p>
              <div className="program__metric"><strong>10,000+</strong><span>{t("people kept warm")}</span></div>
            </div>
          </article>
          <article className="program reveal">
            <div className="program__img">
              <img src={asset("img/env-1.jpg")} alt={t("Save Environment, Save Eyesight awareness drive")} loading="lazy" />
              <span className="program__since">{t("Since 2018")}</span>
            </div>
            <div className="program__body">
              <span className="tag tag--env">{t("Environment · Schedule VII (iv)")}</span>
              <h3>{t("Save Environment, Save Eyesight")}</h3>
              <p>
                {t("Tree-planting drives and awareness on how pollution and deforestation harm eye health, with schools and communities.")}
              </p>
              <div className="program__metric"><strong>100+</strong><span>{t("drives · 20,000+ people")}</span></div>
            </div>
          </article>
        </div>
        <div className="beyond reveal">
          <h3>{t("Beyond eye care")}</h3>
          <div className="beyond__grid">
            <div className="beyond__item">
              <span>👩‍🏫</span>
              <div>
                <strong>{t("Women & livelihoods")}</strong>
                <p>{t("Vocational training and jobs for women and rural youth.")}</p>
              </div>
            </div>
            <div className="beyond__item">
              <span>🥗</span>
              <div>
                <strong>{t("Nutrition & health")}</strong>
                <p>{t("Health check-ups and nutrition awareness for deprived families.")}</p>
              </div>
            </div>
            <div className="beyond__item">
              <span>⚖️</span>
              <div>
                <strong>{t("Free legal aid")}</strong>
                <p>{t("Advice and assistance for the disabled and underprivileged.")}</p>
              </div>
            </div>
            <div className="beyond__item">
              <span>💊</span>
              <div>
                <strong>{t("Health camps & free medicines")}</strong>
                <p>{t("General health check-up camps and drug distribution for poor families.")}</p>
              </div>
            </div>
            <div className="beyond__item">
              <span>🧘</span>
              <div>
                <strong>{t("Yoga & road safety")}</strong>
                <p>{t("Community awareness on yoga, healthy living and road safety.")}</p>
              </div>
            </div>
            <div className="beyond__item">
              <span>📚</span>
              <div>
                <strong>{t("Literacy & skills")}</strong>
                <p>{t("Literacy and skill-development activities for rural youth.")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
