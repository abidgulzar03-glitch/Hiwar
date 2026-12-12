import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import { Chip, Icon } from "../../Components/ui";

import TermsCard from "../Terms/TermsCard.jsx";
import "../../Components/ui/ui.css";
import "../Terms/Terms.css";
import "../Terms/TermsHero.css";

export default function Cookies({ lang: langProp }) {
  const { t, i18n } = useTranslation();
  const lang = (
    langProp ||
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).slice(0, 2);

  const tr = (key) => t(`legal.${key}`, { lng: lang });

  const raw = t("legal.cookies.sections", { lng: lang, returnObjects: true });
  const sections = Array.isArray(raw) ? raw : [];

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out",
      once: true,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [lang, sections.length]);

  return (
    <main className="terms" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <section className="section section--mist terms-hero">
        <div className="container">
          <h1 data-aos="fade-up">{tr("cookies.title")}</h1>
          <p className="section__text" data-aos="fade-up" data-aos-delay="100">
            {tr("cookies.intro")}
          </p>
          <Chip
            as="p"
            className="terms-hero__date"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Icon name="shieldCheck" size={14} />
            {tr("updatedLabel")}: {tr("updated")}
          </Chip>
        </div>
      </section>

      <section className="section">
        <div className="container terms__grid">
          {sections.map((s, i) => (
            <TermsCard key={s.id} index={i + 1} section={s} />
          ))}
        </div>
      </section>
    </main>
  );
}
