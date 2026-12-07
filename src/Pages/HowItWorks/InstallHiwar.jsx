import { useTranslation, Trans } from "react-i18next";
import { Check } from "lucide-react";
import "./InstallHiwar.css";

// Files live in public/HowItWorks/En/ and public/HowItWorks/Ar/.
// Change IMAGE_FILE to your real file name.
const images = {
  en: "/HowItWorks/En/phone-onboarding-language@2x.png",
  ar: "/HowItWorks/Ar/phone-onboarding-language@2x.webp",
};

export default function InstallHiwar() {
  const { t, i18n } = useTranslation();
  const features = t("installHiwar.features", { returnObjects: true });
  const imageSrc = images[i18n.language] ?? images.en;

  return (
    <section
      className="section install"
      id="install-hiwar"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container install__inner">
        <div className="install__content">
          <span className="install__badge">{t("installHiwar.step")}</span>
          <h3 className="install__title">
            {t("installHiwar.title", { returnObjects: true }).map((_, i) => (
              <span key={i} className="install__line">
                <Trans
                  i18nKey={`installHiwar.title.${i}`}
                  components={{ hl: <mark className="install__hl" /> }}
                />
              </span>
            ))}
          </h3>
          <p className="section__text install__text">
            {t("installHiwar.text")}
          </p>
          <ul className="install__features">
            {features.map((item) => (
              <li key={item} className="install__feature">
                <span className="install__check" aria-hidden="true">
                  <Check size={10} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="install__media">
          <img src={imageSrc} alt={t("installHiwar.imageAlt")} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
