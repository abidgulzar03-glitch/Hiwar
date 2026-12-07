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
          <div className="translation__panel">
            <img
              className="translation__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>

          <div className="translation__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="translation__title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p className="translation__lead">{t.lead}</p>

            <ul className="translation__list">
              {t.items.map((item) => (
                <li key={item}>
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
