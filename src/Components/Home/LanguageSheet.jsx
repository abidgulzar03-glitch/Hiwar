import { useEffect, useId, useRef, useState } from "react";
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

const ANIMATION_DURATION = 350;

export default function LanguageSheet({
  open,
  lang = "en",
  onClose,
  onSelect,
}) {
  const titleId = useId();
  const selectedRef = useRef(null);

  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let frameId;
    let timerId;

    if (open) {
      frameId = window.requestAnimationFrame(() => {
        setMounted(true);
        setClosing(false);
      });
    } else if (mounted) {
      frameId = window.requestAnimationFrame(() => {
        setClosing(true);
      });

      timerId = window.setTimeout(() => {
        setMounted(false);
        setClosing(false);
      }, ANIMATION_DURATION);
    }

    return () => {
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }

      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [open, mounted]);

  const visible = open || mounted;
  const isClosing = !open && closing;

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, onClose]);

  useEffect(() => {
    if (visible && !isClosing) {
      selectedRef.current?.focus();
    }
  }, [visible, isClosing, lang]);

  if (!visible) return null;

  const t = copy[lang] || copy.en;

  const handleSelect = (language) => {
    if (isClosing) return;

    if (language === lang) {
      onClose();
      return;
    }

    onSelect(language);
  };

  return (
    <div
      className={`lang-sheet${isClosing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="lang-sheet__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="lang-sheet__panel"
        dir={lang === "ar" ? "rtl" : "ltr"}
        lang={lang}
      >
        <div className="lang-sheet__handle" aria-hidden="true" />

        <h2 id={titleId} className="lang-sheet__title">
          {t.title}
        </h2>

        <div className="lang-sheet__options">
          {["en", "ar"].map((language) => {
            const selected = lang === language;

            return (
              <button
                key={language}
                type="button"
                lang={language}
                ref={selected ? selectedRef : null}
                className={`lang-sheet__option${
                  selected ? " is-selected" : ""
                }`}
                aria-pressed={selected}
                onClick={() => handleSelect(language)}
                disabled={isClosing}
              >
                {selected && (
                  <span className="lang-sheet__check" aria-hidden="true">
                    <Icon name="check" size={14} />
                  </span>
                )}

                <span>{language === "en" ? "English" : "العربية"}</span>
              </button>
            );
          })}
        </div>

        <p className="lang-sheet__note">{t.stay}</p>
      </div>
    </div>
  );
}
