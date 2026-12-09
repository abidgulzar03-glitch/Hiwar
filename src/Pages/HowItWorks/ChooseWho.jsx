import { useTranslation, Trans } from "react-i18next";
import { Check } from "lucide-react";
import "./ChooseWho.css";

const images = {
  en: "/HowItWorks/En/phone-choose-languages@2x.png",
  ar: "/HowItWorks/Ar/phone-choose-languages@2x.png",
};

export default function ChooseWho() {
  const { t, i18n } = useTranslation();
  const features = t("chooseWho.features", { returnObjects: true });
  const imageSrc = images[i18n.language?.split("-")[0]] ?? images.en;

  return (
    <section
      className="section choose"
      id="choose-who"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container choose__inner">
        <div className="choose__content" data-aos="fade-up">
          <span className="choose__badge">{t("chooseWho.step")}</span>

          <h3 className="choose__title">
            <Trans
              i18nKey="chooseWho.title"
              components={{ hl: <span className="highlight" /> }}
            />
          </h3>

          <p className="section__text choose__text">{t("chooseWho.text")}</p>

          <ul className="choose__features">
            {features.map((item, i) => (
              <li
                key={item}
                className="choose__feature"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <span className="choose__check" aria-hidden="true">
                  <Check size={10} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="choose__media"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <img src={imageSrc} alt={t("chooseWho.imageAlt")} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
