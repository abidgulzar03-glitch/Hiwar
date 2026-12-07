import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./LebanonTalks.css";

const IMAGES = {
  en: "/Home/En/home-lebanese-greeting@2x.png",
  ar: "/Home/Ar/home-lebanese-greeting@2x.png",
};

export default function LebanonTalks({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("lebanonTalks", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";
  const [expanded, setExpanded] = useState(false);

  const dialects = Array.isArray(t.dialects) ? t.dialects : [];
  const moreDialects = Array.isArray(t.moreDialects) ? t.moreDialects : [];
  const hasMore = moreDialects.length > 0;

  return (
    <section className="lebanon" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="container lebanon__layout">
        <div className="lebanon__content">
          <h2 className="lebanon__title">
            {t.title}
            <br />
            <mark>{t.highlight}</mark>
          </h2>

          <p className="lebanon__text">{t.text}</p>
          <p className="lebanon__note">{t.note}</p>

          <ul className="lebanon__dialects">
            {dialects.map((dialect, i) => (
              <li
                key={dialect}
                className={i === 0 ? "is-active" : undefined}
                aria-current={i === 0 ? "true" : undefined}
              >
                {dialect}
              </li>
            ))}

            {expanded &&
              moreDialects.map((dialect) => (
                <li key={dialect} className="is-extra">
                  {dialect}
                </li>
              ))}

            {hasMore && (
              <li className="is-more-item">
                <button
                  type="button"
                  className="lebanon__more"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                >
                  {expanded ? t.less : t.more}
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="lebanon__card">
          <img
            className="lebanon__image"
            src={IMAGES[isAr ? "ar" : "en"]}
            alt={t.imageAlt || t.title}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
