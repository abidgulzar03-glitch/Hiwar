import { useTranslation, Trans } from "react-i18next";
import { Check } from "lucide-react";
import "./PairAirpods.css";

const images = {
  en: "/HowItWorks/En/phone-onboarding-language@2x.png",
  ar: "/HowItWorks/Ar/phone-onboarding-language@2x.webp",
};

export default function PairAirpods() {
  const { t, i18n } = useTranslation();
  const features = t("pairAirpods.features", { returnObjects: true });
  const imageSrc = images[i18n.language] ?? images.en;

  return (
    <section
      className="section pair"
      id="pair-airpods"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container pair__inner">
        <div className="pair__media" data-aos="fade-right">
          <img src={imageSrc} alt={t("pairAirpods.imageAlt")} loading="lazy" />
        </div>

        <div className="pair__content" data-aos="fade-up">
          <span className="pair__badge">{t("pairAirpods.step")}</span>

          <h3 className="pair__title">
            <Trans
              i18nKey="pairAirpods.title"
              components={{ hl: <span className="highlight" /> }}
            />
          </h3>

          <p className="section__text pair__text">{t("pairAirpods.text")}</p>

          <ul className="pair__features">
            {features.map((item, i) => (
              <li
                key={item}
                className="pair__feature"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <span className="pair__check" aria-hidden="true">
                  <Check size={10} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
