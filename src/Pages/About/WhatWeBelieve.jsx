import { useTranslation } from "react-i18next";
import { Card } from "../../Components/ui";
import "./WhatWeBelieve.css";

export default function WhatWeBelieve() {
  const { t } = useTranslation();
  const items = t("about.believe.items", { returnObjects: true });

  return (
    <section className="what-we-believe">
      <div className="what-we-believe__inner">
        <h2 className="what-we-believe__title" data-aos="fade-up">
          {t("about.believe.title")}
        </h2>

        <ul className="what-we-believe__grid">
          {items.map((item, i) => (
            <li key={item.text} data-aos="fade-up">
              <Card
                className="belief"
                data-tone={i % 2 === 0 ? "green" : "magenta"}
              >
                <span className="belief__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="belief__title">
                  {item.title.map((line) => (
                    <span className="belief__line" key={line}>
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="belief__text">{item.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
