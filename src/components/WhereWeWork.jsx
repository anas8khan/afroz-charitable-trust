import { useT } from "../i18n/LanguageContext";

const DISTRICTS = [
  { state: "Jharkhand", names: ["Hazaribagh", "Chatra", "Koderma", "Giridih", "Ramgarh", "Latehar"] },
  { state: "Bihar", names: ["Gaya", "Nawada", "Jehanabad", "Arwal"] },
];

export default function WhereWeWork() {
  const t = useT();
  return (
    <section className="section reach">
      <div className="container split split--reverse">
        <div className="reveal reveal--left">
          <p className="eyebrow">{t("Where We Work")}</p>
          <h2>{t("Rooted in the villages of Jharkhand and Bihar")}</h2>
          <p>
            {t("We work across 10 districts of Jharkhand and Bihar — areas with large tribal and rural populations, where an eye surgeon can be a full day's journey away.")}
          </p>
          <div className="districts">
            <h3>{t("Districts we serve")}</h3>
            {DISTRICTS.map(({ state, names }) => (
              <div key={state} className="districts__state">
                <strong>{t(state)}</strong>
                <ul className="chips">
                  {names.map((n) => (
                    <li key={n}>{t(n)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="centres">
            <div className="centre">
              <span className="centre__pin">●</span>
              <div><strong>{t("Dristy Eye Hospital, Chouparan")}</strong><p>{t("Main hospital · Hazaribagh district")}</p></div>
            </div>
            <div className="centre">
              <span className="centre__pin">●</span>
              <div><strong>{t("Vision Centre, Chatra")}</strong><p>{t("Bypass Road, Chatra")}</p></div>
            </div>
            <div className="centre">
              <span className="centre__pin">●</span>
              <div><strong>{t("Vision Centre, Koderma")}</strong><p>{t("Bypass Road, Singhpur, Koderma")}</p></div>
            </div>
            <div className="centre">
              <span className="centre__pin centre__pin--camp">●</span>
              <div><strong>{t("50+ villages")}</strong><p>{t("Covered through doorstep and village camps")}</p></div>
            </div>
            <div className="centre">
              <span className="centre__pin centre__pin--bihar">●</span>
              <div>
                <strong>{t("Gaya, Nawada, Jehanabad and Arwal (Bihar)")}</strong>
                <p>{t("Patients reached through camps and referrals")}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="map reveal reveal--right">
          <svg viewBox="0 0 420 340" style={{ overflow: "visible" }} role="img" aria-label={t("Map of districts served")}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e2f1df" />
                <stop offset="1" stopColor="#dceafa" />
              </linearGradient>
            </defs>
            <path d="M40 90 L120 40 L210 55 L300 40 L380 95 L360 190 L300 270 L190 300 L90 270 L45 190 Z" fill="url(#g1)" stroke="#055e26" strokeWidth="2" />
            <path d="M120 40 L150 170 L90 270" fill="none" stroke="#055e26" strokeDasharray="5 5" strokeWidth="1.4" opacity=".55" />
            <path d="M210 55 L230 170 L300 270" fill="none" stroke="#055e26" strokeDasharray="5 5" strokeWidth="1.4" opacity=".55" />
            <text x="210" y="22" textAnchor="middle" className="map__state">{t("▲ Bihar")}</text>
            <text x="210" y="326" textAnchor="middle" className="map__state map__state--jh">{t("Jharkhand")}</text>
            <text x="80" y="150" className="map__district">{t("Chatra")}</text>
            <text x="250" y="120" className="map__district">{t("Koderma")}</text>
            <text x="160" y="240" className="map__district">{t("Hazaribagh")}</text>
            <g className="map__dots">
              <circle cx="70" cy="200" r="5" />
              <circle cx="110" cy="110" r="5" />
              <circle cx="140" cy="80" r="5" />
              <circle cx="270" cy="80" r="5" />
              <circle cx="330" cy="130" r="5" />
              <circle cx="300" cy="200" r="5" />
              <circle cx="120" cy="250" r="5" />
              <circle cx="230" cy="270" r="5" />
              <circle cx="180" cy="130" r="5" />
              <circle cx="260" cy="230" r="5" />
              <circle cx="90" cy="160" r="5" />
              <circle cx="340" cy="170" r="5" />
            </g>
            <g className="map__centres">
              <circle className="map__pulse" cx="200" cy="200" r="14" />
              <circle cx="200" cy="200" r="9" />
              <circle className="map__pulse" cx="100" cy="125" r="12" />
              <circle cx="100" cy="125" r="7" />
              <circle className="map__pulse" cx="290" cy="150" r="12" />
              <circle cx="290" cy="150" r="7" />
            </g>
            <text x="200" y="228" textAnchor="middle" className="map__label">{t("Chouparan")}</text>
          </svg>
          <div className="map__legend">
            <span><i className="lg-centre" />{t("Eye care centres")}</span>
            <span><i className="lg-camp" />{t("Camp villages")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
