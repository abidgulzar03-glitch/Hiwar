import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import ContactBanner from "./ContactBanner";
import "./Contact.css";

export default function Contact() {
  const { t } = useTranslation();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      easing: "ease-out-quart",
      once: false,
      mirror: true,
      offset: 60,
      throttleDelay: 60,
      disable: reduceMotion,
    });
  }, []);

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
