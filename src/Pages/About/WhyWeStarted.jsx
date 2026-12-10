import { useTranslation } from "react-i18next";
import "./WhyWeStarted.css";

export default function WhyWeStarted() {
  const { t } = useTranslation();
  const paragraphs = t("about.why.paragraphs", { returnObjects: true });

  return (
    <section className="why-we-started">
      <div className="why-we-started__inner">
        <h2 className="why-we-started__title" data-aos="fade-up">
          {t("about.why.title")}
        </h2>
        {paragraphs.map((text, i) => (
          <p
            className="why-we-started__text"
            data-aos="fade-up"
            data-aos-delay={Math.min(100 + i * 100, 400)}
            key={text}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
