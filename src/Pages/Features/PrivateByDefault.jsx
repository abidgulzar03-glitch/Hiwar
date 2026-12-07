import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./PrivateByDefault.css";

const IMAGES = {
  en: "/Features/En/features-privacy@2x.png",
  ar: "/Features/Ar/features-privacy@2x.png",
};

export default function PrivateByDefault({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("privateByDefault", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="private-default" lang={lang}>
      <div className="container">
        <div className="private-default__inner">
          <div className="private-default__panel">
            <img
              className="private-default__img"
              src={isAr ? IMAGES.ar : IMAGES.en}
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>

          <div className="private-default__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="private-default__title">{t.title}</h2>

            <p className="private-default__lead">{t.lead}</p>

            <ul className="private-default__list">
              {t.items.map((item) => (
                <li key={item}>
                  <span className="private-default__check">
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
