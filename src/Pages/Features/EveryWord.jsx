import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./EveryWord.css";

const IMAGES = {
  en: "/Features/En/features-transcript@2x.webp",
  ar: "/Features/Ar/features-transcript@2x.webp",
};

export default function EveryWord({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("everyWord", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="every-word" lang={lang}>
      <div className="container">
        <div className="every-word__inner">
          <div className="every-word__panel">
            <img
              className="every-word__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>

          <div className="every-word__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="every-word__title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p className="every-word__lead">{t.lead}</p>

            <ul className="every-word__list">
              {t.items.map((item) => (
                <li key={item}>
                  <span className="every-word__check">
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
