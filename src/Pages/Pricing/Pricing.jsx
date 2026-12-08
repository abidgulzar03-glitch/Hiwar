import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Chip, Icon } from "../../Components/ui";
import ComparePlans from "./ComparePlans";
import DiscountBanner from "./DiscountBanner";
import BillingFaq from "./BillingFaq";
import DownloadCta from "../HowItWorks/DownloadCta";
import DownloadMinute from "../Download/DownloadMinute";
import "./Pricing.css";

const PLANS = [
  {
    id: "free",
    variant: "ghost",
    prices: { monthly: 0, yearly: 0 },
    href: "#download",
  },
  {
    id: "pro",
    featured: true,
    variant: "light",
    prices: { monthly: 7.99, yearly: 5.99 },
    yearTotal: 71.88,
    href: "#download",
  },
  {
    id: "business",
    variant: "primary",
    perUser: true,
    prices: { monthly: 16, yearly: 12 },
    href: "#contact",
  },
];

const BILLING = ["monthly", "yearly"];

const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export default function Pricing({ className = "" }) {
  const { t } = useTranslation();
  const [billing, setBilling] = useState("yearly");

  return (
    <>
      <section className={`section pricing ${className}`.trim()} id="pricing">
        <div className="container">
          <header className="pricing__head">
            <h1 className="section__title">{t("pricing.title")}</h1>
            <p className="section__text">{t("pricing.lead")}</p>

            <div
              className="pricing__toggle"
              role="group"
              aria-label={t("pricing.billingLabel")}
            >
              {BILLING.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pricing__toggle-btn"
                  aria-pressed={billing === key}
                  onClick={() => setBilling(key)}
                >
                  {t(`pricing.${key}`)}
                  {key === "yearly" && (
                    <span className="pricing__save">{t("pricing.save")}</span>
                  )}
                </button>
              ))}
            </div>
          </header>

          <div className="pricing__grid">
            {PLANS.map((plan) => {
              const raw = t(`pricing.plans.${plan.id}`, {
                returnObjects: true,
              });
              const copy = raw && typeof raw === "object" ? raw : {};
              const features = Array.isArray(copy.features)
                ? copy.features
                : [];
              const price = plan.prices[billing];

              let note = copy.noteMonthly;
              if (billing === "yearly") {
                note = plan.yearTotal
                  ? t(`pricing.plans.${plan.id}.noteYearly`, {
                      total: money(plan.yearTotal),
                      monthly: money(plan.prices.monthly),
                    })
                  : copy.noteYearly;
              }

              return (
                <article
                  key={plan.id}
                  className={`pricing__card${plan.featured ? " pricing__card--featured" : ""}`}
                >
                  <div className="pricing__card-head">
                    <h3 className="pricing__name">{copy.name}</h3>
                    {plan.featured && (
                      <Chip variant="sun">{t("pricing.popular")}</Chip>
                    )}
                  </div>
                  <p className="pricing__desc">{copy.description}</p>

                  <p className="pricing__price" aria-live="polite">
                    <strong dir="ltr">{money(price)}</strong>
                    {plan.id !== "free" && (
                      <span>
                        {plan.perUser
                          ? t("pricing.perUserMonth")
                          : t("pricing.perMonth")}
                      </span>
                    )}
                  </p>
                  <p className="pricing__note">{note}</p>

                  <Button
                    href={plan.href}
                    variant={plan.variant}
                    className="pricing__cta"
                  >
                    {copy.cta}
                  </Button>

                  <hr className="pricing__rule" />

                  <p className="pricing__includes">{copy.includes}</p>
                  <ul className="pricing__features">
                    {features.map((f) => (
                      <li key={f}>
                        <span className="pricing__tick" aria-hidden="true">
                          <Icon name="check" size={10} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ComparePlans />
      <DiscountBanner />
      <BillingFaq />
      <DownloadCta />
      <DownloadMinute />
    </>
  );
}
