import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./LebanonTalks.css";

const IMAGES = {
  en: "/Home/En/home-lebanese-greeting@2x.png",
  ar: "/Home/Ar/home-lebanese-greeting@2x.png",
};

export default function LebanonTalks({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("lebanonTalks", {
    lng: lang,
    returnObjects: true,
  });

  const isAr = lang === "ar";
  const [expanded, setExpanded] = useState(false);

  const dialects = Array.isArray(t.dialects) ? t.dialects : [];
  const moreDialects = Array.isArray(t.moreDialects) ? t.moreDialects : [];

  const hasMore = moreDialects.length > 0;

  return (
    <section className="lebanon" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="container lebanon__layout">
        <div
          className="lebanon__content"
          data-aos="fade-left"
          data-aos-duration="1000"
          data-aos-easing="ease-out-cubic"
          data-aos-once="false"
        >
          <h2
            className="lebanon__title"
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-once="false"
          >
            {t.title}
            <br />
            <mark>{t.highlight}</mark>
          </h2>

          <p
            className="lebanon__text"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-once="false"
          >
            {t.text}
          </p>

          <p
            className="lebanon__note"
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-once="false"
          >
            {t.note}
          </p>

          <ul className="lebanon__dialects">
            {dialects.map((dialect, i) => (
              <li
                key={dialect}
                className={i === 0 ? "is-active" : undefined}
                aria-current={i === 0 ? "true" : undefined}
                data-aos="zoom-in"
                data-aos-delay={350 + i * 70}
                data-aos-duration="650"
                data-aos-once="false"
              >
                {dialect}
              </li>
            ))}

            {expanded &&
              moreDialects.map((dialect, i) => (
                <li
                  key={dialect}
                  className="is-extra"
                  data-aos="zoom-in"
                  data-aos-delay={i * 60}
                  data-aos-once="false"
                >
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

        <div
          className="lebanon__card"
          data-aos="fade-right"
          data-aos-duration="1100"
          data-aos-delay="150"
          data-aos-easing="ease-out-cubic"
          data-aos-once="false"
        >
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
