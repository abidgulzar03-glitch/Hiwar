import { useTranslation } from "react-i18next";
import { Button, Icon } from "../../Components/ui";
import "./ContactBanner.css";

export default function ContactBanner() {
  const { t } = useTranslation();

  return (
    <section className="contact-banner">
      <div className="container">
        <div className="contact-banner__box" data-aos="zoom-out">
          <span className="contact-banner__icon">
            <Icon name="building" size={24} />
          </span>
          <div className="contact-banner__copy">
            <h2 className="contact-banner__title">
              {t("contact.banner.title")}
            </h2>
            <p className="contact-banner__text">{t("contact.banner.text")}</p>
          </div>
          <Button
            href="mailto:sales@hiwar.app?subject=Demo"
            className="contact-banner__cta"
          >
            {t("contact.banner.cta")}
          </Button>
        </div>
      </div>
    </section>
  );
}
