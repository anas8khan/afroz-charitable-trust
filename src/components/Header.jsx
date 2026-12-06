import { useEffect, useState } from "react";
import { asset, blogHref, getRoute, homeHref } from "../routes";
import { DONATE_URL } from "../config";
import { useT } from "../i18n/LanguageContext";

const LINKS = [
  { id: "#about", label: "About" },
  { id: "#work", label: "Our Work" },
  { id: "#hospital", label: "Hospital" },
  { id: "#impact", label: "Impact", className: "nav__opt" },
  { id: "#stories", label: "Stories", className: "nav__opt" },
  { id: "#transparency", label: "Transparency" },
  { id: "#csr", label: "CSR Partnership", className: "nav__csr" },
  { id: "blog", label: "Blog", href: blogHref() },
  { id: "#contact", label: "Contact" },
];

export default function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const route = getRoute().name;
  const [active, setActive] = useState(route === "blog" || route === "post" ? "blog" : "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page, highlight the nav link of the section in the middle of the viewport
  useEffect(() => {
    if (route !== "home") return;
    const targets = LINKS.filter((l) => l.id.startsWith("#")).map((l) => document.querySelector(l.id)).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, [route]);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`} id="top">
      <div className="container header__inner">
        <a href={homeHref("#top")} className="logo" aria-label={t("Afroj Charitable Trust – home")}>
          <img className="logo__mark" src={asset("logo-mark.png")} alt="" width="50" height="51" />{" "}
          <span className="logo__text">
            <span className="logo__name">{t("Afroj")}</span> <span className="logo__trust">{t("Charitable Trust")}</span>
            <small>{t("Small Act… Act Impact")}</small>
          </span>
        </a>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label={t("Main")}>
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href || homeHref(l.id)}
              onClick={close}
              aria-current={active === l.id && l.id === "blog" ? "page" : undefined}
              className={[l.className, active === l.id && "active"].filter(Boolean).join(" ") || undefined}
            >
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="header__cta">
          <a href={homeHref("#csr")} className="btn btn--primary header__partner">{t("Partner with Us")}</a>
          <a href={DONATE_URL} target="_blank" rel="noopener" className="btn btn--accent header__donate">
            <span className="heart" aria-hidden="true">♥</span> {t("Donate")}
          </a>
        </div>
        <button
          className="burger"
          id="burger"
          aria-label={t("Open menu")}
          aria-expanded={open}
          aria-controls="nav"
          type="button"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
