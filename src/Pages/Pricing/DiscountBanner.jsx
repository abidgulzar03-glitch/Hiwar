import { useTranslation } from "react-i18next";
import { Button } from "../../Components/ui";
import "./DiscountBanner.css";

export default function DiscountBanner({ className = "" }) {
  const { t } = useTranslation();

  return (
    <aside className={`card discount ${className}`.trim()} data-aos="fade-up">
      <span className="discount__icon" aria-hidden="true">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
      </span>

      <div className="discount__body">
        <h3 className="discount__title">
          {t("pricing.discount.title", {
            defaultValue: "Working for an NGO, a school or a public hospital?",
          })}
        </h3>
        <p className="discount__text">
          {t("pricing.discount.text", {
            defaultValue:
              "Non-profits and education get 50% off Business plans.",
          })}
        </p>
      </div>

      <Button href="#contact" variant="primary" className="discount__cta">
        {t("pricing.discount.cta", { defaultValue: "Apply for the discount" })}
      </Button>
    </aside>
  );
}
