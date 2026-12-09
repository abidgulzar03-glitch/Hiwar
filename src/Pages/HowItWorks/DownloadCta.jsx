import { useTranslation } from "react-i18next";
import { Smartphone } from "lucide-react";
import "./DownloadCta.css";

export default function DownloadCta({
  title,
  text,
  iosHref = "#",
  androidHref = "#",
  id,
  className = "",
}) {
  const { t, i18n } = useTranslation();

  const stores = [
    { key: "iphone", href: iosHref },
    { key: "android", href: androidHref },
  ];

  return (
    <section
      id={id}
      className={`cta ${className}`.trim()}
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container">
        <div className="cta__card" data-aos="zoom-out" data-aos-duration="1000">
          <div className="cta__content" data-aos="fade-up">
            <h2 className="cta__title">{title ?? t("downloadCta.title")}</h2>

            <p className="cta__text">{text ?? t("downloadCta.text")}</p>
          </div>

          <div className="cta__buttons" data-aos="fade-up" data-aos-delay="200">
            {stores.map(({ key, href }) => (
              <a key={key} href={href} className="cta__btn">
                <Smartphone size={18} aria-hidden="true" />

                <span className="cta__btn-label">
                  <small>{t("downloadCta.downloadFor")}</small>
                  <strong>{t(`downloadCta.${key}`)}</strong>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
