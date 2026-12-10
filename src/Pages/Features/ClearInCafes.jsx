import AOS from "aos";
import { useTranslation } from "react-i18next";
import "./ClearInCafes.css";

const IMAGES = {
  en: "/Features/En/features-noise@2x.png",
  ar: "/Features/Ar/features-noise@2x.png",
};

export default function ClearInCafes({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("clearInCafes", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="clear-cafes" lang={lang}>
      <div className="container">
        <div className="clear-cafes__inner">
          <div className="clear-cafes__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="clear-cafes__title" data-aos="fade-up">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p
              className="clear-cafes__lead"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t.lead}
            </p>
          </div>

          <div
            className="clear-cafes__panel"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <img
              className="clear-cafes__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
              onLoad={() => AOS.refresh()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
