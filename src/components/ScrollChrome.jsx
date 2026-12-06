import { useEffect, useRef, useState } from "react";
import { DONATE_URL } from "../config";
import { homeHref } from "../routes";
import { useT } from "../i18n/LanguageContext";

// Reading-progress bar at the top of the page and the mobile floating Donate / Partner bar
// (hidden near the top of the page and while the CSR section is on screen).
export default function ScrollChrome() {
  const t = useT();
  const bar = useRef(null);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const csr = document.getElementById("csr");
      const inCsr = csr && y > csr.offsetTop - window.innerHeight && y < csr.offsetTop + csr.offsetHeight;
      setShowCta(y > 600 && !inCsr);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className={`float-cta${showCta ? " show" : ""}`}>
        <a href={DONATE_URL} target="_blank" rel="noopener" className="float-cta__donate">
          {t("♥ Donate")}
        </a>
        <a href={homeHref("#csr")} className="float-cta__partner">{t("Partner with Us")}</a>
      </div>
    </>
  );
}
