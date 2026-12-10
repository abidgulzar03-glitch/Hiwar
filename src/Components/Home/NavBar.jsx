import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Icon } from "../ui";
import LanguageSheet from "./LanguageSheet.jsx";
import "../ui/ui.css";
import "./NavBar.css";

const LOGOS = {
  en: encodeURI("/Home/En/Enlogo.jpg"),
  ar: encodeURI("/Home/En/Enlogo.jpg"),
};

const text = {
  en: {
    brand: "Hiwar",
    links: [
      "How it works",
      "Features",
      "Languages",
      "Pricing",
      "Support",
      "About",
      "Contact",
    ],
    switchLabel: "العربية",
    getApp: "Get the app",
    note: "Free on iPhone and Android",
    open: "Open menu",
    close: "Close menu",
  },
  ar: {
    brand: "حوار",
    links: [
      "كيف يعمل",
      "المزايا",
      "اللغات",
      "الأسعار",
      "الدعم",
      "من نحن",
      "اتصل بنا",
    ],
    switchLabel: "English",
    getApp: "حمّل التطبيق",
    note: "مجاني على iPhone وAndroid",
    open: "فتح القائمة",
    close: "إغلاق القائمة",
  },
};

const hrefs = [
  "/how-it-works",
  "/features",
  "/languages",
  "/pricing",
  "/help",
  "/about",
  "/contact",
];

export default function NavBar({ lang = "en", onSwitchLanguage }) {
  const [open, setOpen] = useState(false);
  const [langSheetOpen, setLangSheetOpen] = useState(false);

  const { pathname } = useLocation();

  const t = text[lang];
  const close = () => setOpen(false);

  const [prevPath, setPrevPath] = useState(pathname);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
    setLangSheetOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 901px)");
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = (e) => e.matches && close();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const pickLanguage = (next) => {
    if (next !== lang) onSwitchLanguage?.(next);
    setLangSheetOpen(false);
  };

  return (
    <>
      <header
        className={`navbar ${open ? "navbar--open" : ""}`}
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="navbar__bar">
          <Link
            to="/"
            className="navbar__logo"
            onClick={() => {
              close();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img src={LOGOS[lang]} alt="" />
            <span className="navbar__name">{t.brand}</span>
          </Link>

          <nav className="navbar__links">
            {t.links.slice(0, 5).map((label, i) => (
              <NavLink key={hrefs[i]} to={hrefs[i]}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__btn navbar__btn--outline navbar__switch"
              onClick={() => setLangSheetOpen(true)}
            >
              <Icon name="globe" size={15} />
              <span>{t.switchLabel}</span>
            </button>

            <Link
              to="/download"
              className="navbar__btn navbar__btn--primary navbar__desktop"
            >
              {t.getApp}
            </Link>

            <button
              type="button"
              className={`navbar__toggle ${open ? "is-active" : ""}`}
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? t.close : t.open}
              aria-expanded={open}
              aria-controls="navbar-menu"
            >
              {open ? (
                <Icon name="x" size={20} />
              ) : (
                <Icon name="menu" size={20} />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div id="navbar-menu" className="navbar__menu" key={lang}>
            <nav>
              {t.links.map((label, i) => (
                <NavLink
                  key={hrefs[i]}
                  to={hrefs[i]}
                  className="navbar__row"
                  style={{ "--item-index": i }}
                  onClick={close}
                >
                  <span>{label}</span>
                  <Icon name="chevron" size={18} className="navbar__chevron" />
                </NavLink>
              ))}
            </nav>

            <div className="navbar__lang" dir="ltr">
              <span
                className={`navbar__lang-indicator ${
                  lang === "ar" ? "is-ar" : "is-en"
                }`}
              />

              <button
                type="button"
                lang="en"
                className={lang === "en" ? "is-active" : ""}
                aria-pressed={lang === "en"}
                onClick={() => pickLanguage("en")}
              >
                English
              </button>

              <button
                type="button"
                lang="ar"
                className={lang === "ar" ? "is-active" : ""}
                aria-pressed={lang === "ar"}
                onClick={() => pickLanguage("ar")}
              >
                العربية
              </button>
            </div>

            <Link
              to="/download"
              className="navbar__btn navbar__btn--primary navbar__full"
              onClick={close}
            >
              {t.getApp}
            </Link>

            <p className="navbar__note">{t.note}</p>
          </div>
        )}
      </header>

      <div className="navbar__mobile-sheet">
        <LanguageSheet
          open={langSheetOpen}
          lang={lang}
          onClose={() => setLangSheetOpen(false)}
          onSelect={pickLanguage}
        />
      </div>
    </>
  );
}
