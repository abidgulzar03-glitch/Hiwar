import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import { CONTACT } from "./HelpData";

const CARDS = [
  { id: "chat", icon: "messageSquare", href: CONTACT.chat },
  { id: "whatsapp", icon: "phone", href: CONTACT.whatsapp, external: true },
  {
    id: "email",
    icon: "mail",
    href: `mailto:${CONTACT.email}`,
    label: CONTACT.email,
  },
];

export default function HelpContact() {
  const { t } = useTranslation();

  return (
    <section className="help-contact" id="chat">
      <div className="container">
        <h2 className="help-contact__title" data-aos="fade-up">
          {t("help.contact.title")}
        </h2>
        <p
          className="help-contact__text"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {t("help.contact.text")}
        </p>

        <ul className="help-contact__grid">
          {CARDS.map(({ id, icon, href, label, external }) => (
            <li key={id} className="card help-contact__card" data-aos="fade-up">
              <Icon name={icon} size={20} />
              <h3>{t(`help.contact.${id}.title`)}</h3>
              <p>{t(`help.contact.${id}.text`)}</p>
              <a
                className="help-link"
                href={href}
                dir={label ? "ltr" : undefined}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {label || t(`help.contact.${id}.cta`)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
