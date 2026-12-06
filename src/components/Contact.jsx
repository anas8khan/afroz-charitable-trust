import { useState } from "react";
import { OFFICIAL_EMAIL, PHONE, WEB3FORMS_KEY } from "../config";
import { useT } from "../i18n/LanguageContext";

const PROGRAMMES = [
  "Cataract surgery sponsorship",
  "Village screening camps",
  "School Eye Screening",
  "Hospital equipment & medicines",
  "Dristy Institute of Paramedical and Vision Science",
  "One Eye One Tree",
  "Blanket of Light Mission",
  "Not sure – advise me",
];
const BUDGETS = ["Below ₹5 lakh", "₹5 – 25 lakh", "₹25 lakh – 1 crore", "Above ₹1 crore"];
const EMPTY = { name: "", org: "", email: "", phone: "", programme: "", budget: "", message: "" };

function Field({ label, children }) {
  return (
    <label>
      <span>
        {label}
        <span className="req" aria-hidden="true"> *</span>
      </span>
      {children}
    </label>
  );
}

function EnquiryForm() {
  const t = useT();
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | mailto
  const set = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.target.botcheck.checked) return;

    // Until the Web3Forms access key is set up, open the visitor's email app addressed to the trust.
    if (!WEB3FORMS_KEY) {
      const body = [
        `Full name: ${data.name}`,
        `Organisation: ${data.org}`,
        `Work email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Programme of interest: ${data.programme}`,
        `Indicative budget: ${data.budget}`,
        "",
        data.message,
      ].join("\n");
      window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(`CSR enquiry – ${data.org}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `CSR enquiry – ${data.org}`,
          from_name: "Afroj Charitable Trust website",
          "Full name": data.name,
          Organisation: data.org,
          email: data.email,
          Phone: data.phone,
          "Programme of interest": data.programme,
          "Indicative budget": data.budget,
          Message: data.message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
      setData(EMPTY);
      setStatus("sent");
    } catch (err) {
      console.error("Enquiry could not be sent:", err);
      setStatus("error");
    }
  };

  return (
    <form className="form reveal reveal--right" id="csrForm" onSubmit={onSubmit}>
      <h3>{t("CSR / Partnership enquiry")}</h3>
      <p className="form__note form__note--top">{t("All fields are required.")}</p>
      <div className="form__row">
        <Field label={t("Full name")}>
          <input type="text" name="name" autoComplete="name" value={data.name} onChange={set} required />
        </Field>
        <Field label={t("Organisation")}>
          <input type="text" name="org" autoComplete="organization" value={data.org} onChange={set} required />
        </Field>
      </div>
      <div className="form__row">
        <Field label={t("Work email")}>
          <input type="email" name="email" autoComplete="email" value={data.email} onChange={set} required />
        </Field>
        <Field label={t("Phone")}>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            value={data.phone}
            onChange={set}
            required
            pattern="\+?[0-9\s\-]{10,18}"
            title={t("Please enter a valid phone number.")}
          />
        </Field>
      </div>
      <div className="form__row">
        <Field label={t("Programme of interest")}>
          <select name="programme" value={data.programme} onChange={set} required>
            <option value="" disabled>{t("Select an option")}</option>
            {PROGRAMMES.map((p) => (
              <option key={p} value={p}>{t(p)}</option>
            ))}
          </select>
        </Field>
        <Field label={t("Indicative budget")}>
          <select name="budget" value={data.budget} onChange={set} required>
            <option value="" disabled>{t("Select an option")}</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>{t(b)}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={t("Message")}>
        <textarea name="message" rows="4" value={data.message} onChange={set} required />
      </Field>
      {/* Honeypot for spam bots – hidden from people */}
      <input type="checkbox" name="botcheck" className="form__hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn--primary btn--lg btn--block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t("Sending…") : t("Send Enquiry")}
      </button>
      <div aria-live="polite">
        {status === "mailto" && (
          <p className="form__status form__status--ok">
            {t("Your email app should now open with the enquiry addressed to")} <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
            {t(". Please press Send there to complete your enquiry.")}
          </p>
        )}
        {status === "sent" && (
          <p className="form__status form__status--ok">
            {t("Thank you! Your enquiry has been sent. Our CSR team will get back to you shortly.")}
          </p>
        )}
        {status === "error" && (
          <p className="form__status form__status--error">
            {t("Sorry, your enquiry could not be sent. Please try again or email us at")}{" "}
            <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
          </p>
        )}
      </div>
      <p className="form__note">
        {WEB3FORMS_KEY ? t("Your enquiry goes straight to") : t("Sending opens your email app with the enquiry addressed to")}{" "}
        <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
      </p>
    </form>
  );
}

export default function Contact() {
  const t = useT();
  return (
    <section className="section contact" id="contact">
      <div className="container split split--top">
        <div className="reveal reveal--left">
          <p className="eyebrow">{t("Let's Work Together")}</p>
          <h2>{t("Talk to us about a partnership")}</h2>
          <p>{t("Tell us your focus area and budget. We will share a tailored proposal and invite you for a field visit.")}</p>
          <ul className="contact__list">
            <li>
              <span>👤</span>
              <div><strong>{t("CSR contact")}</strong><p>{t("Md. Imran Khan, Secretary & Trustee")}</p></div>
            </li>
            <li><span>📞</span><div><strong>{t("Phone")}</strong><p><a href={PHONE.href}>{PHONE.label}</a></p></div></li>
            <li>
              <span>✉️</span>
              <div>
                <strong>{t("Email")}</strong>
                <p><a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a></p>
              </div>
            </li>
            <li>
              <span>📍</span>
              <div>
                <strong>{t("Registered office")}</strong>
                <p>{t("Vill. Marheri, PO+PS Chouparan, Dist. Hazaribagh, Jharkhand – 825406")}</p>
              </div>
            </li>
            <li>
              <span>🏥</span>
              <div>
                <strong>{t("Dristy Eye Hospital")}</strong>
                <p>
                  {t("Hospital Road, Tajpur, Chouparan, Hazaribagh, Jharkhand – 825406 ·")}{" "}
                  <a href="tel:+919006440240">+91 90064 40240</a>
                </p>
              </div>
            </li>
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
