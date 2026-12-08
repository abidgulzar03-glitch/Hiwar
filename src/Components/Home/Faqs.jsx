import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "../ui";
import "./Faqs.css";

const asArray = (value) => (Array.isArray(value) ? value : [value]);

export default function Faqs({ helpHref = "#support" }) {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const title = asArray(t("faqs.title", { returnObjects: true }));
  const items = t("faqs.items", { returnObjects: true });
  const list = Array.isArray(items) ? items : [];

  return (
    <section className="section section--mist faqs">
      <div className="container faqs__layout">
        <div
          className="section__head section__head--stacked faqs__intro"
          data-aos="fade-up"
          data-aos-duration="900"
        >
          <h2 className="section__title">
            {title.map((line, i) => (
              <span key={i} className="faqs__line">
                {line}
              </span>
            ))}
          </h2>

          <p className="section__text">{t("faqs.text")}</p>

          <a href={helpHref} className="faqs__link">
            {t("faqs.cta")}
          </a>
        </div>

        <ul className="faqs__list">
          {list.map(({ q, a }, i) => {
            const open = openIndex === i;

            return (
              <li
                key={q}
                className={`faq${open ? " faq--open" : ""}`}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={i * 100}
              >
                <h3>
                  <button
                    type="button"
                    className="faq__question"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                  >
                    {q}
                    <Icon name={open ? "minus" : "plus"} size={18} />
                  </button>
                </h3>

                <div
                  id={`faq-panel-${i}`}
                  className="faq__panel"
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                >
                  <div className="faq__inner">
                    <p>{a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
