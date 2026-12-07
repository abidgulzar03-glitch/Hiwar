import { useTranslation } from "react-i18next";
import { Button } from "../ui";
import "./ThreeSteps.css";

const step1Image = "/Home/En/home-step-1-connect@2x.png";
const step2Image = "/Home/En/home-step-2-languages@2x.png";
const step3Image = "/Home/En/home-step-3-talk@2x.png";

export default function ThreeSteps({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("threeSteps", {
    lng: lang,
    returnObjects: true,
  });

  const images = [step1Image, step2Image, step3Image];

  return (
    <section
      className="three-steps section"
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="container">
        <div className="section__head three-steps__head">
          <div>
            <h2 className="section__title">{t.title}</h2>
            <p className="section__text">{t.subtitle}</p>
          </div>

          <Button href="#setup-guide" variant="outline">
            {t.guide}
          </Button>
        </div>

        <div className="three-steps__grid">
          {t.steps.map((step, index) => (
            <div className="three-steps__item" key={index}>
              <div className="three-steps__number">
                <span>{index + 1}</span>
                <i />
              </div>

              <div className="three-steps__card">
                <img
                  src={images[index]}
                  alt={step.title}
                  className="three-steps__image"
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
