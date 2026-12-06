import { useEffect } from "react";
import useReveal from "./hooks/useReveal";
import { getRoute } from "./routes";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollChrome from "./components/ScrollChrome";
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import PostPage from "./pages/PostPage";
import NotFoundPage from "./pages/NotFoundPage";

const route = getRoute();

function Page() {
  if (route.name === "home") return <HomePage />;
  if (route.name === "blog") return <BlogPage />;
  if (route.name === "post") return <PostPage slug={route.slug} />;
  return <NotFoundPage />;
}

export default function App() {
  useReveal();

  // Content is rendered by React after load, so jump to a #section link (e.g. from a blog page) once it exists,
  // and re-align while lazy-loaded images above it settle – unless the visitor has started scrolling.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    const timers = [0, 400, 1200].map((ms) => setTimeout(go, ms));
    const stop = () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", go);
    };
    window.addEventListener("load", go, { once: true });
    const events = ["wheel", "touchstart", "keydown"];
    events.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
    return () => {
      stop();
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, []);

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Page />
      </main>
      <Footer />
      <ScrollChrome />
    </>
  );
}
