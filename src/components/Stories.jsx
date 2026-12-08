import { useT } from "../i18n/LanguageContext";
import { asset } from "../routes";

export default function Stories() {
  const t = useT();
  return (
    <section className="section stories" id="stories">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("Stories of Change")}</p>
          <h2>{t("Real people. Real villages. Restored lives.")}</h2>
        </div>
        <article className="feature-story reveal">
          <img src={asset("img/drivers-camp-exam.jpg")} alt={t("Eye examination at a free screening camp by Dristy Eye Hospital")} loading="lazy" />
          <div className="feature-story__body">
            <span className="tag tag--health">{t("Story of change")}</span>
            <h3>{t("Kabilash Devi: from rejected to independent")}</h3>
            <p>
              {t("Kabilash Devi's eyesight had failed so badly that she could no longer look after herself, and her own family had turned away from her. A screening camp in her village brought her to Dristy Eye Hospital, where free cataract surgery restored her sight.")}
            </p>
            <p>
              {t("Today she lives with independence and dignity again — proof that treatment is not only about the eyes, but about giving a person their life back.")}
            </p>
          </div>
        </article>
        <div className="story-grid">
          <figure className="story reveal">
            <blockquote>
              {t("“Being 78 and unable to travel, I thought my failing vision would never be addressed. They came to my village, and now I can see my grandchildren play again. It feels like a new life!”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-rajeshwari.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Rajeshwari Devi, 78")}</strong><span>{t("Doorstep Care Camp")}</span></div>
            </figcaption>
          </figure>
          <figure className="story reveal">
            <blockquote>
              {t("“Before the camp, I had trouble reading the blackboard, which made studying hard. Now I have clear vision and confidence in my studies.”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-pooja.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Pooja")}</strong><span>{t("School Eye Screening")}</span></div>
            </figcaption>
          </figure>
          <figure className="story reveal">
            <blockquote>
              {t("“Regaining my sight not only changed my life but allowed me to plant a tree that now shades my farm.”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-ramesh.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Ramesh")}</strong><span>{t("Cataract patient · One Eye One Tree")}</span></div>
            </figcaption>
          </figure>
          <figure className="story reveal">
            <blockquote>
              {t("“As someone with a physical disability, getting to a hospital was impossible. This doorstep camp gave me hope and restored my vision without the stress of travel.”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-amit.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Amit Kumar")}</strong><span>{t("Doorstep Care Camp")}</span></div>
            </figcaption>
          </figure>
          <figure className="story reveal">
            <blockquote>
              {t("“The blanket I received not only kept my family warm during the coldest nights but also reminded me of their genuine care.”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-asha.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Asha Devi")}</strong><span>{t("Blanket of Light Mission")}</span></div>
            </figcaption>
          </figure>
          <figure className="story reveal">
            <blockquote>
              {t("“This tree will outlive me and provide for my grandchildren — a gift of sight and nature.”")}
            </blockquote>
            <figcaption>
              <img src={asset("img/story-rekha.jpg")} alt="" loading="lazy" />
              <div><strong>{t("Rekha Devi")}</strong><span>{t("Cataract patient · One Eye One Tree")}</span></div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
