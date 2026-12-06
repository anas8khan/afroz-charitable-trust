import { useEffect } from "react";

// Adds `is-visible` to every `.reveal` element as it scrolls into view, with an automatic stagger
// between sibling reveals in a grid. Runs once after the page mounts.
export default function useReveal() {
  useEffect(() => {
    const reveals = [...document.querySelectorAll(".reveal")];
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      if (siblings.length > 1) el.style.setProperty("--d", `${(siblings.indexOf(el) % 6) * 0.08}s`);
    });
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
