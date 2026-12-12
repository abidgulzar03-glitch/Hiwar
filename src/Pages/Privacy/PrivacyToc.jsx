import { useTranslation } from "react-i18next";
import "./PrivacyToc.css";

export default function PrivacyToc({
  lang = "en",
  sections,
  activeId,
  onSelect,
}) {
  const { t } = useTranslation();
  const title = t("legal.toc", { lng: lang });

  return (
    <nav className="privacy-toc" aria-label={title}>
      <h2 className="privacy-toc__title" data-aos="fade-up">
        {title}
      </h2>
      <ul className="privacy-toc__list">
        {sections.map((s, i) => (
          <li key={s.id} data-aos="fade-up" data-aos-delay={i * 40}>
            <button
              type="button"
              className="privacy-toc__link"
              aria-current={s.id === activeId ? "true" : undefined}
              onClick={() => onSelect(s.id)}
            >
              {s.heading}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
