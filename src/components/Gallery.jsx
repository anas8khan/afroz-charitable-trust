import { asset } from "../routes";
import { useT } from "../i18n/LanguageContext";

const PHOTOS = [
  ["tree-2.jpg", "Tree plantation with patients"],
  ["drivers-camp-banner.jpg", "Free eye check-up camp for truck drivers on Drivers' Day"],
  ["camp-2.jpg", "Village eye camp"],
  ["blanket-2.jpg", "Blanket distribution"],
  ["drivers-camp-eye-test.jpg", "Vision test with a trial lens frame"],
  ["school-2.jpg", "School eye screening"],
  ["care-2.jpg", "Patients after cataract surgery"],
  ["drivers-camp-ophthalmoscope.jpg", "Eye examination at a free camp"],
  ["env-2.jpg", "Environment awareness drive"],
  ["tree-3.jpg", "Planting a tree after surgery"],
  ["drivers-camp-medicines.jpg", "Free medicines at an eye camp"],
  ["blanket-3.jpg", "Winter relief"],
  ["camp-3.jpg", "Doorstep eye check-up"],
  ["hospital-2.jpg", "Dristy Eye Hospital, Chouparan"],
];

export default function Gallery() {
  const t = useT();
  return (
    <section className="field">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">{t("From the Field")}</p>
          <h2>{t("Our work, as it happens")}</h2>
        </div>
      </div>
      <div className="field__track" aria-label={t("Photo gallery")}>
        <div className="field__row">
          {/* The row is rendered twice so the marquee loops seamlessly; the copy is hidden from screen readers. */}
          {[false, true].map((copy) =>
            PHOTOS.map(([file, alt]) => (
              <img key={`${file}-${copy}`} src={asset(`img/${file}`)} alt={t(alt)} loading="lazy" aria-hidden={copy || undefined} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
