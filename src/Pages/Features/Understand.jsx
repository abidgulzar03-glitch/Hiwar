import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./Understand.css";

const IMAGES = {
  en: "/Features/En/features-dialects@2x.png",
  ar: "/Features/Ar/features-dialects@2x.png",
};

export default function Understands({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("understands", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="understands" lang={lang}>
      <div className="container">
        <div className="understands__inner">
          <div className="understands__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="understands__title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p className="understands__lead">{t.lead}</p>

            <ul className="understands__list">
              {t.items.map((item) => (
                <li key={item}>
                  <span className="understands__check">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="understands__panel">
            <img
              className="understands__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
