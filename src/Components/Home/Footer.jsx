import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LanguageSwitch, Mark } from "../ui";
import LanguageSheet from "./LanguageSheet.jsx";
import "../ui/ui.css";
import "./Footer.css";

const COLUMN_HREFS = [
  ["/how-it-works", "/features", "/languages", "/pricing", "/download"],
  ["/about", "/careers", "/press-kit", "/contact"],
  ["/help", "/how-it-works#setup", "/how-it-works#compatibility", "/status"],
  ["/privacy", "/terms", "/cookies"],
];

const SOCIALS = [
  { name: "Instagram", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "YouTube", href: "#" },
];

const scrollToTop = (href) => {
  if (!href.includes("#")) window.scrollTo({ top: 0 });
};

export default function Footer({ lang = "en", onSwitchLanguage }) {
  const { t } = useTranslation();
  const [langSheetOpen, setLangSheetOpen] = useState(false);

  const raw = t("footer.columns", { lng: lang, returnObjects: true });
  const columns = Array.isArray(raw) ? raw : [];

  const pickLanguage = (next) => {
    if (next !== lang) onSwitchLanguage?.(next);
    setLangSheetOpen(false);
  };

  return (
    <>
      <footer
        className="footer section--night"
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <Link
                to="/"
                className="footer__logo"
                onClick={() => scrollToTop("/")}
              >
                <Mark size={26} />
                {t("footer.brand", { lng: lang })}
              </Link>

              <p>{t("footer.tagline", { lng: lang })}</p>
            </div>

            {columns.map(({ title, links }, c) => (
              <nav key={title} className="footer__column" aria-label={title}>
                <h3>{title}</h3>

                <ul>
                  {links.map((label, i) => {
                    const href = COLUMN_HREFS[c]?.[i] || "/";

                    return (
                      <li key={label}>
                        <Link to={href} onClick={() => scrollToTop(href)}>
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>

          <div className="footer__bottom">
            <p className="footer__legal">
              {t("footer.legal", { lng: lang, year: new Date().getFullYear() })}
            </p>

            <div className="footer__tools">
              <ul className="footer__social">
                {SOCIALS.map(({ name, href }) => (
                  <li key={name}>
                    <a href={href}>{name}</a>
                  </li>
                ))}
              </ul>

              <LanguageSwitch
                lang={lang}
                onSwitch={() => setLangSheetOpen(true)}
              />
            </div>
          </div>
        </div>
      </footer>

      <LanguageSheet
        open={langSheetOpen}
        lang={lang}
        onClose={() => setLangSheetOpen(false)}
        onSelect={pickLanguage}
      />
    </>
  );
}
