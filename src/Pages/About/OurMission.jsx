import { useTranslation } from "react-i18next";
import "./OurMission.css";

export default function OurMission() {
  const { t } = useTranslation();
  const lines = t("about.mission.title", { returnObjects: true });

  return (
    <section className="our-mission">
      <div className="our-mission__inner">
        <p className="our-mission__label" data-aos="fade-up">
          {t("about.mission.label")}
        </p>
        <h2 className="our-mission__title">
          {lines.map((line, i) => (
            <span
              className="our-mission__line"
              data-aos="fade-up"
              data-aos-delay={100 + i * 120}
              key={line}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
