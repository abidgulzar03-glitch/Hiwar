import { useTranslation } from "react-i18next";
import { Ear, AudioLines, Languages, Volume2 } from "lucide-react";
import "./WhatHappens.css";

const icons = [Ear, AudioLines, Languages, Volume2];

const widths = [12, 30, 22, 20];
const colors = ["listen", "understand", "translate", "speak"];

export default function WhatHappens() {
  const { t, i18n } = useTranslation();
  const stages = t("whatHappens.stages", { returnObjects: true });
  const ticks = t("whatHappens.ticks", { returnObjects: true });

  return (
    <section
      className="section section--night happens"
      id="what-happens"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="happens__title">{t("whatHappens.title")}</h2>

          <p className="section__text happens__subtitle">
            {t("whatHappens.subtitle")}
          </p>
        </div>

        <ol className="happens__stages">
          {stages.map((stage, i) => {
            const Icon = icons[i];

            return (
              <li
                key={stage.title}
                className="happens__stage"
                data-aos="fade-up"
                data-aos-delay={i * 120}
              >
                <div className="happens__icon-row">
                  <span className="happens__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                </div>

                <h3 className="happens__stage-title">{stage.title}</h3>

                <p className="happens__stage-text">{stage.description}</p>
              </li>
            );
          })}
        </ol>

        <div
          className="happens__timeline"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="happens__timeline-head">
            <span>{t("whatHappens.delay")}</span>
            <span>{t("whatHappens.target")}</span>
          </div>

          <div className="happens__bar">
            {stages.map((stage, i) => (
              <span
                key={stage.title}
                className={`happens__seg happens__seg--${colors[i]}`}
                style={{ width: `${widths[i]}%` }}
              >
                {stage.title}
              </span>
            ))}
          </div>

          <div className="happens__ticks">
            {ticks.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
