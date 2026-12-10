import AOS from "aos";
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
            <h2 className="understands__title" data-aos="fade-up">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>

            <p
              className="understands__lead"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t.lead}
            </p>

            <ul className="understands__list">
              {t.items.map((item, i) => (
                <li
                  key={item}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(150 + i * 70, 800)}
                >
                  <span className="understands__check">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="understands__panel"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <img
              className="understands__img"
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
