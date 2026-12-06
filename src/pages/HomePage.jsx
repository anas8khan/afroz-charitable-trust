import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";
import Hero from "../components/Hero";
import Impact from "../components/Impact";
import About from "../components/About";
import Journey from "../components/Journey";
import Message from "../components/Message";
import HowWeWork from "../components/HowWeWork";
import OurWork from "../components/OurWork";
import Hospital from "../components/Hospital";
import CsrAlignment from "../components/CsrAlignment";
import WhereWeWork from "../components/WhereWeWork";
import Stories from "../components/Stories";
import Gallery from "../components/Gallery";
import BlogTeaser from "../components/BlogTeaser";
import CsrPartnership from "../components/CsrPartnership";
import Partners from "../components/Partners";
import Transparency from "../components/Transparency";
import GetInvolved from "../components/GetInvolved";
import Contact from "../components/Contact";

const META = {
  en: {
    title: "Afroj Charitable Trust | Small Act, Act Impact in Rural Jharkhand & Bihar since 2013",
    description:
      "Afroj Charitable Trust (Reg. No. 10949/1310 · 12A · 80G · CSR-1 CSR00020786) has provided 74,344+ free cataract surgeries in rural Jharkhand and Bihar, alongside school eye screening, health camps, winter relief, tree plantation and skill training. Partner with us under CSR.",
  },
  hi: {
    title: "अफ़रोज चैरिटेबल ट्रस्ट | 2013 से ग्रामीण झारखंड और बिहार में छोटा प्रयास, बड़ा प्रभाव",
    description:
      "अफ़रोज चैरिटेबल ट्रस्ट (पंजीकरण सं. 10949/1310) झारखंड और बिहार में मुफ़्त मोतियाबिंद ऑपरेशन, स्कूल नेत्र जाँच, घर-द्वार नेत्र शिविर, पौधारोपण और सर्दी राहत चलाता है। CSR के तहत हमसे जुड़ें।",
  },
};

export default function HomePage() {
  const { lang } = useLanguage();
  useDocumentMeta(META[lang].title, META[lang].description);
  return (
    <>
      <Hero />
      <Impact />
      <About />
      <Journey />
      <Message />
      <HowWeWork />
      <OurWork />
      <Hospital />
      <CsrAlignment />
      <WhereWeWork />
      <Stories />
      <Gallery />
      <BlogTeaser />
      <CsrPartnership />
      <Partners />
      <Transparency />
      <GetInvolved />
      <Contact />
    </>
  );
}
