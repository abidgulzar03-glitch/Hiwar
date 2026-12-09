import { useTranslation, Trans } from "react-i18next";
import "./PickMode.css";

const modes = [
  { id: "conversation", image: "/HowItWorks/En/mode-conversation.svg" },
  { id: "listen", image: "/HowItWorks/En/mode-listen.svg" },
  { id: "speaker", image: "/HowItWorks/En/mode-speaker.svg" },
];

export default function PickMode() {
  const { t, i18n } = useTranslation();
  const labels = t("pickMode.labels", { returnObjects: true });

  return (
    <section
      className="section pick"
      id="pick-mode"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container">
        <div data-aos="fade-up">
          <h2 className="pick__title">
            <Trans i18nKey="pickMode.title" components={{ br: <br /> }} />
          </h2>
        </div>

        <p
          className="section__text pick__subtitle"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {t("pickMode.subtitle")}
        </p>

        <div className="pick__grid">
          {modes.map(({ id, image }, i) => (
            <article
              key={id}
              className="pick__card"
              data-aos="fade-up"
              data-aos-delay={150 + i * 150}
            >
              <div className="pick__media">
                <img src={image} alt="" loading="lazy" />
              </div>

              <h3 className="pick__card-title">
                {t(`pickMode.modes.${id}.title`)}
              </h3>

              <dl className="pick__rows">
                {["earbuds", "translation", "bestFor"].map((key) => (
                  <div key={key} className="pick__row">
                    <dt>{labels[key]}</dt>
                    <dd>{t(`pickMode.modes.${id}.${key}`)}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
