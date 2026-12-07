import { useTranslation } from "react-i18next";
import NavBar from "../../Home/NavBar";
import Footer from "../../Home/Footer";
import ThreeSteps from "../../Home/ThreeSteps";
import ThreeWay from "../../Home/ThreeWay";
import ConversationFlowing from "../../Home/ConversationFlowing";

import "../global.css";

export default function HowItWorks() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;

  const switchLanguage = () => {
    i18n.changeLanguage(lang === "en" ? "ar" : "en");
  };

  return (
    <>
      <NavBar lang={lang} onSwitchLanguage={switchLanguage} />

      <main>
        <ThreeSteps lang={lang} />
        <ThreeWay lang={lang} />
        <ConversationFlowing lang={lang} />
      </main>

      <Footer lang={lang} onSwitchLanguage={switchLanguage} />
    </>
  );
}
