import { useEffect, useId, useRef } from "react";
import { Icon } from "../ui";
import "./LanguageSheet.css";

const copy = {
  en: {
    title: "Choose language",
    stay: "You will stay on the same page.",
  },
  ar: {
    title: "اختر اللغة",
    stay: "ستبقى في الصفحة نفسها.",
  },
};

export default function LanguageSheet({
  open,
  lang = "en",
  onClose,
  onSelect,
}) {
  const titleId = useId();
  const selectedRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) selectedRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const t = copy[lang];

  return (
    <div
      className="lang-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="lang-sheet__backdrop"
        onClick={onClose}
        data-aos="fade-in"
        data-aos-duration="250"
      />

      <div
        className="lang-sheet__panel"
        dir={lang === "ar" ? "rtl" : "ltr"}
        lang={lang}
        data-aos="zoom-in"
        data-aos-duration="400"
        data-aos-easing="ease-out-cubic"
      >
        <div className="lang-sheet__handle" aria-hidden="true" />

        <h2 id={titleId} className="lang-sheet__title">
          {t.title}
        </h2>

        <div className="lang-sheet__options">
          <button
            type="button"
            lang="en"
            ref={lang === "en" ? selectedRef : null}
            className={`lang-sheet__option ${
              lang === "en" ? "is-selected" : ""
            }`}
            aria-pressed={lang === "en"}
            onClick={() => onSelect("en")}
          >
            {lang === "en" && (
              <span className="lang-sheet__check" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
            )}
            <span>English</span>
          </button>

          <button
            type="button"
            lang="ar"
            ref={lang === "ar" ? selectedRef : null}
            className={`lang-sheet__option ${
              lang === "ar" ? "is-selected" : ""
            }`}
            aria-pressed={lang === "ar"}
            onClick={() => onSelect("ar")}
          >
            {lang === "ar" && (
              <span className="lang-sheet__check" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
            )}
            <span>العربية</span>
          </button>
        </div>

        <p className="lang-sheet__note">{t.stay}</p>
      </div>
    </div>
  );
}
