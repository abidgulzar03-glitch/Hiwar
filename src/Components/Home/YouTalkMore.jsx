import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Chip, Icon } from "../ui";
import "./YouTalkMore.css";

const asArray = (value) => (Array.isArray(value) ? value : [value]);

export default function YouTalkMore({
  compareHref = "/pricing",
  freeHref = "/download",
  proHref = "/download",
}) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState("pro");

  const title = asArray(t("youTalkMore.title", { returnObjects: true }));

  const plans = [
    { key: "free", href: freeHref },
    { key: "pro", href: proHref, popular: true },
  ];

  return (
    <section className="section you-talk-more">
      <div className="container you-talk-more__layout">
        <div
          className="section__head section__head--stacked you-talk-more__intro"
          data-aos="fade-up"
          data-aos-duration="900"
        >
          <h2 className="section__title">
            {title.map((line, i) => (
              <span key={i} className="you-talk-more__line">
                {line}
              </span>
            ))}
          </h2>

          <p className="section__text">{t("youTalkMore.text")}</p>

          <a href={compareHref} className="you-talk-more__compare">
            {t("youTalkMore.compare")}
          </a>
        </div>

        <div className="you-talk-more__plans">
          {plans.map(({ key, href, popular }, index) => {
            const active = selected === key;

            const features = asArray(
              t(`youTalkMore.plans.${key}.features`, {
                returnObjects: true,
              }),
            );

            const period = t(`youTalkMore.plans.${key}.period`);

            return (
              <article
                key={key}
                className="plan"
                data-active={active ? "true" : "false"}
                onClick={() => setSelected(key)}
                onFocus={() => setSelected(key)}
                data-aos="fade-up"
                data-aos-duration="900"
                data-aos-delay={index * 150}
              >
                <header className="plan__head">
                  <h3>{t(`youTalkMore.plans.${key}.name`)}</h3>

                  {popular && (
                    <Chip variant="sun">{t("youTalkMore.popular")}</Chip>
                  )}
                </header>

                <p className="plan__price">
                  {t(`youTalkMore.plans.${key}.price`)}
                  {period && <small>{period}</small>}
                </p>

                <ul className="plan__features">
                  {features.map((feature) => (
                    <li key={feature}>
                      <span className="plan__check">
                        <Icon name="check" size={12} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={active ? "light" : "ghost"}
                  href={href}
                  className="plan__cta"
                >
                  {t(`youTalkMore.plans.${key}.cta`)}
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
