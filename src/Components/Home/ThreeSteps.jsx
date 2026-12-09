import { useTranslation } from "react-i18next";
import { Button } from "../ui";
import "./ThreeSteps.css";

const stepImages = {
  en: [
    "/Home/En/home-step-1-connect@2x.png",
    "/Home/En/home-step-2-languages@2x.png",
    "/Home/En/home-step-3-talk@2x.png",
  ],
  ar: [
    "/Home/Ar/home-step-1-connect@2x.png",
    "/Home/Ar/home-step-2-languages@2x.png",
    "/Home/Ar/home-step-3-talk@2x.png",
  ],
};

const animations = ["zoom-in", "fade-up", "flip-up"];

export default function ThreeSteps({ lang = "en" }) {
  const { t: translate } = useTranslation();

  const t = translate("threeSteps", {
    lng: lang,
    returnObjects: true,
  });

  const images = stepImages[lang] || stepImages.en;

  return (
    <section
      className="three-steps section"
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="container">
        <div
          className="section__head three-steps__head"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-once="false"
        >
          <div>
            <h2 className="section__title">{t.title}</h2>
            <p className="section__text">{t.subtitle}</p>
          </div>

          <div data-aos="fade-left" data-aos-delay="150" data-aos-once="false">
            <Button href="#setup-guide" variant="outline">
              {t.guide}
            </Button>
          </div>
        </div>

        <div className="three-steps__grid">
          {t.steps.map((step, index) => (
            <div
              className="three-steps__item"
              key={index}
              data-aos={animations[index]}
              data-aos-duration="1000"
              data-aos-delay={index * 180}
              data-aos-easing="ease-out-cubic"
              data-aos-once="false"
            >
              <div className="three-steps__number">
                <span>{index + 1}</span>
                <i />
              </div>

              <div className="three-steps__card">
                <img
                  src={images[index]}
                  alt={step.title}
                  className="three-steps__image"
                  loading="lazy"
                />
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
