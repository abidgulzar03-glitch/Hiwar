import { useEffect } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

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

import "./global.css";

function Layout() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "en";

  const switchLanguage = () => {
    i18n.changeLanguage(lang === "en" ? "ar" : "en");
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
  const lang = i18n.resolvedLanguage || "en";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = i18n.dir(lang);
    localStorage.setItem("lang", lang);
  }, [lang, i18n]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/features" element={<Features />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/pricing" element={<Pricing />} />
      </Route>
    </Routes>
  );
}
