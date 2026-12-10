import AOS from "aos";
import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./Translation.css";

const IMAGES = {
  en: "/Features/En/features-streaming@2x.png",
  ar: "/Features/Ar/features-streaming@2x.png",
};

export default function Translation({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("translation", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="translation" lang={lang}>
      <div className="container">
        <div className="translation__inner">
          <div className="translation__panel" data-aos="zoom-in">
            <img
              className="translation__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
              onLoad={() => AOS.refresh()}
            />
          </div>

          <div className="translation__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="translation__title" data-aos="fade-up">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p
              className="translation__lead"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t.lead}
            </p>

            <ul className="translation__list">
              {t.items.map((item, i) => (
                <li
                  key={item}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(200 + i * 80, 1000)}
                >
                  <span className="translation__check">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
