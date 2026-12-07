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
        <div className="section__head section__head--stacked stay-yours__intro">
          <h2 className="section__title">
            {title.map((line, i) => (
              <span key={i} className="stay-yours__line">
                {line}
              </span>
            ))}
          </h2>
          <p className="section__text">{t("stayYours.text")}</p>
          <Button
            variant="ghost"
            href={privacyHref}
            className="stay-yours__cta"
          >
            {t("stayYours.cta")}
          </Button>
        </div>

        <ul className="stay-yours__list">
          {ITEMS.map(({ key, icon }) => (
            <li key={key} className="stay-yours__item">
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
