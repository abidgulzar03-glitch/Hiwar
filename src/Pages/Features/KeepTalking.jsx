import AOS from "aos";
import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./KeepTalking.css";

const IMAGES = {
  en: "/Features/En/features-offline@2x.png",
  ar: "/Features/Ar/features-offline@2x.png",
};

export default function KeepTalking({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("keepTalking", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="keep-talking" lang={lang}>
      <div className="container">
        <div className="keep-talking__inner">
          <div className="keep-talking__text" dir={isAr ? "rtl" : "ltr"}>
            <h2 className="keep-talking__title" data-aos="fade-up">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p
              className="keep-talking__lead"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t.lead}
            </p>

            <ul className="keep-talking__list">
              {t.items.map((item, i) => (
                <li
                  key={item}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(200 + i * 80, 1000)}
                >
                  <span className="keep-talking__check">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="keep-talking__panel"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <img
              className="keep-talking__img"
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
