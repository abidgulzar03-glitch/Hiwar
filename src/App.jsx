import { useEffect } from "react";
import { Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

import NavBar from "./Components/Home/NavBar";
import HomeHero from "./Components/Home/HomeHero";
import ThreeSteps from "./Components/Home/ThreeSteps";
import ThreeWay from "./Components/Home/ThreeWay";
import LebanonTalks from "./Components/Home/LebanonTalks";
import ConversationFlowing from "./Components/Home/ConversationFlowing";
import MomentsThatMatter from "./Components/Home/MomentsThatMatter";
import StartingNextDoor from "./Components/Home/StartingNextDoor";
import StayYours from "./Components/Home/StayYours";
import YouTalkMore from "./Components/Home/YouTalkMore";
import Faqs from "./Components/Home/Faqs";
import StartsHere from "./Components/Home/StartsHere";
import Footer from "./Components/Home/Footer";



import HowItWorks from "./Pages/HowItWorks/HowItWorks";
import Features from "./Pages/Features/Features";
import Languages from "./Pages/Languages/Languages";
import Pricing from "./Pages/Pricing/Pricing";
import Download from "./Pages/Download/Download";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Help from "./Pages/Support/Help";
import Privacy from "./Pages/Privacy/Privacy";
import Terms from "./Pages/Terms/Terms";
import Cookies from "./Pages/Cookies/Cookies";
import Careers from "./Pages/Careers/Careers";
import PressKit from "./Pages/PressKit/PressKit";

import "./global.css";

function Layout() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "en";

  const switchLanguage = (next) => {
    i18n.changeLanguage(next);
  };

  return (
    <>
      <NavBar lang={lang} onSwitchLanguage={switchLanguage} />

      <main>
        <Outlet />
      </main>

      <Footer lang={lang} onSwitchLanguage={switchLanguage} />
    </>
  );
}

function Home() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "en";

  return (
    <>
      <HomeHero lang={lang} />
      <ThreeSteps lang={lang} />
      <ThreeWay lang={lang} />
      <LebanonTalks lang={lang} />
      <ConversationFlowing lang={lang} />
      <StartingNextDoor lang={lang} />
      <MomentsThatMatter lang={lang} />
      <StayYours lang={lang} />
      <YouTalkMore lang={lang} />
      <Faqs lang={lang} />
      <StartsHere lang={lang} />
    </>
  );
}

export default function App() {
  const { i18n } = useTranslation();
  const location = useLocation();

  const lang = i18n.resolvedLanguage || "en";

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 70,
      delay: 0,
      throttleDelay: 50,
      disable: reduceMotion,
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = i18n.dir(lang);

    localStorage.setItem("lang", lang);

    AOS.refreshHard();
  }, [lang, i18n]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/features" element={<Features />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/download" element={<Download />} />
        <Route path="/help" element={<Help />} />
        <Route path="/support" element={<Navigate to="/help" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/careers" element={<Careers lang={lang} />} />
        <Route path="/press-kit" element={<PressKit lang={lang} />} />
      </Route>
    </Routes>
  );
}
