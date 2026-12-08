import { useTranslation } from "react-i18next";
import { Button, Icon } from "../ui";
import "./StayYours.css";

const ITEMS = [
  { key: "encrypted", icon: "lock" },
  { key: "saved", icon: "fileText" },
  { key: "offline", icon: "smartphone" },
  { key: "ai", icon: "shieldCheck" },
];

export default function StayYours({ privacyHref = "#privacy" }) {
  const { t } = useTranslation();

  const raw = t("stayYours.title", { returnObjects: true });
  const title = Array.isArray(raw) ? raw : [raw];

  return (
    <section className="section section--night stay-yours">
      <div className="container stay-yours__layout">
        <div
          className="section__head section__head--stacked stay-yours__intro"
          data-aos="fade-right"
          data-aos-duration="900"
        >
          <h2 className="section__title">
            {title.map((line, i) => (
              <span key={i} className="stay-yours__line">
                {line}
              </span>
            ))}
          </h2>

          <p className="section__text" data-aos="fade-up" data-aos-delay="150">
            {t("stayYours.text")}
          </p>

          <div data-aos="fade-up" data-aos-delay="300">
            <Button
              variant="ghost"
              href={privacyHref}
              className="stay-yours__cta"
            >
              {t("stayYours.cta")}
            </Button>
          </div>
        </div>

        <ul className="stay-yours__list">
          {ITEMS.map(({ key, icon }, index) => (
            <li
              key={key}
              className="stay-yours__item"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay={index * 150}
            >
              <span className="stay-yours__icon">
                <Icon name={icon} size={20} />
              </span>

              <div>
                <h3>{t(`stayYours.items.${key}.title`)}</h3>
                <p>{t(`stayYours.items.${key}.description`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
