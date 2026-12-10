import { useState, useId } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Minus } from "lucide-react";
import "./BillingFaq.css";

export default function BillingFaq() {
  const { t } = useTranslation();
  const baseId = useId();
  const items = t("billingFaq.items", { returnObjects: true });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="section section--mist billing-faq"
      aria-labelledby={`${baseId}-title`}
    >
      <div className="container billing-faq__inner">
        <header className="section__head section__head--stacked">
          <h2
            id={`${baseId}-title`}
            className="section__title"
            data-aos="fade-up"
          >
            {t("billingFaq.title")}
          </h2>
          <p className="section__text" data-aos="fade-up" data-aos-delay="100">
            {t("billingFaq.subtitle")}
          </p>
        </header>

        <ul className="billing-faq__list">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li
                key={i}
                className="billing-faq__item"
                data-open={isOpen}
                data-aos="fade-up"
                data-aos-delay={Math.min(i * 70, 420)}
              >
                <h3 className="billing-faq__q">
                  <button
                    id={btnId}
                    type="button"
                    className="billing-faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus size={18} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="billing-faq__panel"
                >
                  <div className="billing-faq__panel-inner">
                    <p className="billing-faq__a">{item.a}</p>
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
