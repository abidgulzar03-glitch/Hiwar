import { useTranslation, Trans } from "react-i18next";
import { Check } from "lucide-react";
import "./HandOver.css";

const images = {
  en: "/HowItWorks/En/phone-conversation@2x.png",
  ar: "/HowItWorks/Ar/phone-conversation@2x.png",
};

export default function HandOver() {
  const { t, i18n } = useTranslation();
  const features = t("handOver.features", { returnObjects: true });
  const imageSrc = images[i18n.language?.split("-")[0]] ?? images.en;

  return (
    <section
      className="section handover"
      id="hand-over"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container handover__inner">
        <div className="handover__media" data-aos="fade-right">
          <img src={imageSrc} alt={t("handOver.imageAlt")} loading="lazy" />
        </div>

        <div className="handover__content" data-aos="fade-up">
          <span className="handover__badge">{t("handOver.step")}</span>

          <h3 className="handover__title">
            <Trans
              i18nKey="handOver.title"
              components={{ hl: <span className="highlight" />, br: <br /> }}
            />
          </h3>

          <p className="section__text handover__text">{t("handOver.text")}</p>

          <ul className="handover__features">
            {features.map((item, i) => (
              <li
                key={item}
                className="handover__feature"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <span className="handover__check" aria-hidden="true">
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
