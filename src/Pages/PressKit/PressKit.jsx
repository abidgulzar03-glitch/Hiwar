import { useTranslation } from "react-i18next";
import PressHero from "./PressHero.jsx";
import PressFacts from "./PressFacts.jsx";
import PressAbout from "./PressAbout.jsx";
import PressAssets from "./PressAssets.jsx";
import PressContact from "./PressContact.jsx";
import "./PressKit.css";

export default function PressKit({ lang = "en" }) {
  const { t } = useTranslation();
  const tr = (key, opts) => t(`pressPage.${key}`, { lng: lang, ...opts });

  return (
    <div className="press">
      <PressHero tr={tr} />
      <PressFacts tr={tr} />
      <PressAbout tr={tr} />
      <PressAssets tr={tr} />
      <PressContact tr={tr} />
    </div>
  );
}
