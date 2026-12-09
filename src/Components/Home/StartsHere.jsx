import { useTranslation } from "react-i18next";
import { Button } from "../ui";
import "./StartsHere.css";

const asArray = (value) => (Array.isArray(value) ? value : [value]);

export default function StartsHere({
  iosHref = "https://apps.apple.com",
  androidHref = "https://play.google.com",
  qrSrc = "/qr.jpg",
}) {
  const { t } = useTranslation();

  const title = asArray(t("startsHere.title", { returnObjects: true }));

  const stores = [
    { key: "ios", name: "iPhone", href: iosHref },
    { key: "android", name: "Android", href: androidHref },
  ];

  return (
    <section className="section starts-here">
      <div className="container">
        <div
          className="starts-here__box"
          data-aos="zoom-out"
          data-aos-duration="1100"
          data-aos-delay="100"
          data-aos-easing="ease-out-cubic"
        >
          <div className="starts-here__copy">
            <h2 className="section__title">
              {title.map((line, i) => (
                <span key={i} className="starts-here__line">
                  {line}
                </span>
              ))}
            </h2>

            <p className="section__text">{t("startsHere.text")}</p>

            <div className="row starts-here__stores">
              {stores.map(({ key, name, href }) => (
                <Button
                  key={key}
                  href={href}
                  icon="smartphone"
                  iconSize={20}
                  className="starts-here__store"
                >
                  <span className="starts-here__store-text">
                    <small>{t("startsHere.downloadFor")}</small>
                    <b>{name}</b>
                  </span>
                </Button>
              ))}
            </div>
          </div>

          <div className="starts-here__qr-panel">
            <figure className="starts-here__qr">
              <img src={qrSrc} alt={t("startsHere.qrAlt")} />
              <figcaption>{t("startsHere.scan")}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
