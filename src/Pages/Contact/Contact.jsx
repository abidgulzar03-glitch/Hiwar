import { useTranslation } from "react-i18next";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import ContactBanner from "./ContactBanner";
import "./Contact.css";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <main className="contact">
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-hero__title" data-aos="fade-up">
            {t("contact.hero.title")}
          </h1>
          <p
            className="contact-hero__text"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {t("contact.hero.text")}
          </p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main__inner">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
