import { useTranslation } from "react-i18next";
import "./OurMission.css";

export default function OurMission() {
  const { t } = useTranslation();
  const lines = t("about.mission.title", { returnObjects: true });

  return (
    <section className="our-mission">
      <div className="our-mission__inner">
        <p className="our-mission__label">{t("about.mission.label")}</p>
        <h2 className="our-mission__title">
          {lines.map((line) => (
            <span className="our-mission__line" key={line}>
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
