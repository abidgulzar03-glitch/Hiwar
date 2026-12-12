import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import PrivacyHero from "./PrivacyHero.jsx";
import PrivacyToc from "./PrivacyToc.jsx";
import PrivacySection from "./PrivacySection.jsx";
import "../../Components/ui/ui.css";
import "./Privacy.css";

export default function Privacy({ lang: langProp }) {
  const { t, i18n } = useTranslation();

  const lang = (
    langProp ||
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).slice(0, 2);

  const sections = useMemo(() => {
    const raw = t("legal.privacy.sections", {
      lng: lang,
      returnObjects: true,
    });

    return Array.isArray(raw) ? raw : [];
  }, [t, lang]);

  const [activeId, setActiveId] = useState("");

  const currentActiveId = sections.some((s) => s.id === activeId)
    ? activeId
    : sections[0]?.id || "";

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
  }, [lang, sections]);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-96px 0px -60% 0px",
      },
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [sections]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setActiveId(id);
  };

  return (
    <main className="privacy" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <PrivacyHero lang={lang} />

      <div className="section">
        <div className="container privacy__body">
          <PrivacyToc
            lang={lang}
            sections={sections}
            activeId={currentActiveId}
            onSelect={goTo}
          />

          <article className="privacy__content">
            {sections.map((s, i) => (
              <PrivacySection key={s.id} index={i + 1} section={s} />
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
