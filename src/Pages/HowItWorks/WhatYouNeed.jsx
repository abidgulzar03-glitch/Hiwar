import { useTranslation } from "react-i18next";
import { Headphones, Smartphone, Check, Info } from "lucide-react";
import "./WhatYouNeed.css";

const cards = [
  { id: "earbuds", Icon: Headphones },
  { id: "phone", Icon: Smartphone },
];

export default function WhatYouNeed() {
  const { t, i18n } = useTranslation();

  return (
    <section
      className="section section--mist need"
      id="what-you-need"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container">
        <h2 className="need__title" data-aos="fade-up">
          {t("whatYouNeed.title")}
        </h2>

        <div className="need__grid">
          {cards.map(({ id, Icon }, i) => {
            const items = t(`whatYouNeed.cards.${id}.items`, {
              returnObjects: true,
            });

            return (
              <article
                key={id}
                className="need__card"
                data-aos={i === 0 ? "fade-right" : "fade-left"}
                data-aos-delay={i * 150}
              >
                <Icon className="need__icon" size={20} aria-hidden="true" />

                <h3 className="need__card-title">
                  {t(`whatYouNeed.cards.${id}.title`)}
                </h3>

                <ul className="need__list">
                  {items.map((item, index) => (
                    <li
                      key={item}
                      className="need__item"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <span className="need__check" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="need__note" data-aos="fade-up">
                  <Info size={14} aria-hidden="true" />
                  <span>{t(`whatYouNeed.cards.${id}.note`)}</span>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
