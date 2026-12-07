import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../ui";
import "./NavBar.css";
import "../ui/ui.css";

const PLAY_STORE_URL = "https://play.google.com";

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
    switchLang: "ar",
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
    switchLang: "en",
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
  "/#support",
  "/#about",
  "/#contact",
];

export default function NavBar({ lang = "en", onSwitchLanguage }) {
  const [open, setOpen] = useState(false);
  const t = text[lang];
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = (e) => e.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const pickLanguage = (next) => {
    if (next !== lang) onSwitchLanguage();
  };

  return (
    <header
      className={`navbar ${open ? "navbar--open" : ""}`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="navbar__bar">
        <Link to="/" className="navbar__logo" onClick={close}>
          <img src={LOGOS[lang]} alt="" />
          <span className="navbar__name">{t.brand}</span>
        </Link>

        <nav className="navbar__links">
          {t.links.slice(0, 5).map((label, i) => (
            <Link key={hrefs[i]} to={hrefs[i]}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__btn navbar__btn--outline navbar__switch"
            onClick={onSwitchLanguage}
          >
            <Icon name="globe" size={15} />
            <span lang={t.switchLang}>{t.switchLabel}</span>
          </button>
          <a
            href={PLAY_STORE_URL}
            className="navbar__btn navbar__btn--primary navbar__desktop"
          >
            {t.getApp}
          </a>
          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setOpen(!open)}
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
        <div id="navbar-menu" className="navbar__menu">
          <nav>
            {t.links.map((label, i) => (
              <Link
                key={hrefs[i]}
                to={hrefs[i]}
                className="navbar__row"
                onClick={close}
              >
                {label}
                <Icon name="chevron" size={18} className="navbar__chevron" />
              </Link>
            ))}
          </nav>

          <div className="navbar__lang" dir="ltr">
            <button
              type="button"
              lang="en"
              aria-pressed={lang === "en"}
              onClick={() => pickLanguage("en")}
            >
              English
            </button>
            <button
              type="button"
              lang="ar"
              aria-pressed={lang === "ar"}
              onClick={() => pickLanguage("ar")}
            >
              العربية
            </button>
          </div>

          <a
            href={PLAY_STORE_URL}
            className="navbar__btn navbar__btn--primary navbar__full"
          >
            {t.getApp}
          </a>
          <p className="navbar__note">{t.note}</p>
        </div>
      )}
    </header>
  );
}
