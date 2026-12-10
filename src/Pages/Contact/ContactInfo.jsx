import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./ContactInfo.css";

const ITEMS = [
  { id: "support", icon: "messageSquare", href: "/help" },
  {
    id: "business",
    icon: "building",
    href: "mailto:sales@hiwar.app",
    label: "sales@hiwar.app",
  },
  {
    id: "press",
    icon: "mail",
    href: "mailto:press@hiwar.app",
    label: "press@hiwar.app",
  },
  {
    id: "office",
    icon: "mapPin",
    href: "https://maps.google.com/?q=Beirut,Lebanon",
  },
];

export default function ContactInfo() {
  const { t } = useTranslation();

  return (
    <ul className="contact-info">
      {ITEMS.map(({ id, icon, href, label }, i) => (
        <li
          className="contact-info__item"
          data-aos="fade-up"
          data-aos-delay={i * 80}
          key={id}
        >
          <span className="contact-info__icon">
            <Icon name={icon} size={20} />
          </span>
          <div>
            <h3 className="contact-info__title">
              {t(`contact.info.${id}.title`)}
            </h3>
            <p className="contact-info__text">{t(`contact.info.${id}.text`)}</p>
            <a
              className="contact-info__link"
              href={href}
              dir={label ? "ltr" : undefined}
            >
              {label || t(`contact.info.${id}.link`)}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
