import { useTranslation } from "react-i18next";
import "./ThreeWay.css";

const ICONS = {
  conversation: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.5 2.5-5.5 6-5.5s6 2 6 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.8 3 2.6 3 5.2" />
    </>
  ),
  listen: (
    <path d="M4 18v-6a8 8 0 0 1 16 0v6M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z" />
  ),
  speaker: (
    <path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" />
  ),
};

const MODES = ["conversation", "listen", "speaker"];
const HIGHLIGHTED = "listen";

const IMAGES = {
  en: "/Home/En/home-listen-mode@2x.png",
  ar: "/Home/Ar/home-listen-mode@2x.png",
};

function ModeIcon({ name }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export default function ThreeWay({ lang = "en" }) {
  const { t: translate } = useTranslation();

  const t = translate("threeWay", {
    lng: lang,
    returnObjects: true,
  });

  const isAr = lang === "ar";

  return (
    <section className="three-way" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="container three-way__layout">
        <div
          className="three-way__content"
          data-aos="fade-right"
          data-aos-duration="1000"
          data-aos-easing="ease-out-cubic"
          data-aos-once="false"
        >
          <h2
            className="three-way__title"
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-once="false"
          >
            {t.title}
          </h2>

          <p
            className="three-way__subtitle"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-once="false"
          >
            {t.subtitle}
          </p>

          <div className="three-way__modes">
            {MODES.map((key, index) => (
              <div
                key={key}
                className={`three-way__mode ${
                  key === HIGHLIGHTED ? "is-active" : ""
                }`}
                data-aos="fade-up"
                data-aos-duration="850"
                data-aos-delay={300 + index * 160}
                data-aos-easing="ease-out-cubic"
                data-aos-once="false"
              >
                <span className="three-way__icon">
                  <ModeIcon name={key} />
                </span>

                <span className="three-way__mode-text">
                  <strong>{t.modes[key].title}</strong>
                  <span>{t.modes[key].description}</span>

                  {t.modes[key].tags.length > 0 && (
                    <span className="three-way__tags">
                      {t.modes[key].tags.map((tag) => (
                        <small key={tag}>{tag}</small>
                      ))}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="three-way__preview"
          data-aos="fade-left"
          data-aos-duration="1100"
          data-aos-delay="200"
          data-aos-easing="ease-out-cubic"
          data-aos-once="false"
        >
          <img
            className="three-way__image"
            src={IMAGES[isAr ? "ar" : "en"]}
            alt={t.title}
            width="280"
            height="540"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
