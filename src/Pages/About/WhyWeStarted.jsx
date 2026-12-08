import { useTranslation } from "react-i18next";
import "./WhyWeStarted.css";

export default function WhyWeStarted() {
  const { t } = useTranslation();
  const paragraphs = t("about.why.paragraphs", { returnObjects: true });

  return (
    <section className="why-we-started">
      <div className="why-we-started__inner">
        <h2 className="why-we-started__title">{t("about.why.title")}</h2>
        {paragraphs.map((text) => (
          <p className="why-we-started__text" key={text}>
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
