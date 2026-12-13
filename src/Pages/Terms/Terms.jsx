import { useTranslation } from "react-i18next";
import TermsHero from "./TermsHero.jsx";
import TermsCard from "./TermsCard.jsx";
import "../../Components/ui/ui.css";
import "./Terms.css";

export default function Terms({ lang: langProp }) {
  const { t, i18n } = useTranslation();

  const lang = (
    langProp ||
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).slice(0, 2);

  const raw = t("legal.terms.sections", {
    lng: lang,
    returnObjects: true,
  });

  const sections = Array.isArray(raw) ? raw : [];

  return (
    <main className="terms" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <TermsHero lang={lang} />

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
