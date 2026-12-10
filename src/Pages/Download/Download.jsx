import { useEffect, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "../../Components/ui";
import "./Download.css";
import DownloadNeeds from "./DownloadNeeds";
import DownloadMinute from "./DownloadMinute";

const PHONE_IMAGES = {
  en: "/Download/En/phone-onboarding-language@2x.webp",
  ar: "/Download/Ar/phone-onboarding-language@2x.webp",
};

const QR_IMAGE = "/Download/qr.png";

const APP_STORE_URL = "https://apps.apple.com";
const PLAY_STORE_URL = "https://play.google.com";
const COUNTRY_CODE = "+961";

export default function Download({ onSendLink }) {
  const { t, i18n } = useTranslation();
  const inputId = useId();

  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      easing: "ease-out-quart",
      once: false,
      mirror: true,
      offset: 60,
      throttleDelay: 60,
      disable: reduceMotion,
    });
  }, []);

  const title = t("download.hero.title", {
    returnObjects: true,
  });

  const onSubmit = async (e) => {
    e.preventDefault();

    const digits = phone.replace(/\D/g, "");

    if (digits.length < 6 || digits.length > 12) {
      setStatus("invalid");
      alert("Please enter a valid phone number.");
      return;
    }

    setStatus("sending");

    try {
      if (typeof onSendLink !== "function") {
        setStatus("idle");
        alert(
          `Phone number entered successfully: ${COUNTRY_CODE} ${digits}\n\nSMS service is not connected yet.`,
        );
        return;
      }

      await onSendLink({
        countryCode: COUNTRY_CODE,
        phone: digits,
      });

      setStatus("sent");

      alert("Success! Your download link has been sent to your phone number.");
    } catch {
      setStatus("failed");

      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <section className="dl-hero" id="download">
        <div className="container dl-hero__inner">
          <div className="dl-hero__copy">
            <h1 className="dl-hero__title">
              {title.map((line, i) => (
                <span key={line} data-aos="fade-up" data-aos-delay={i * 100}>
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="dl-hero__lead"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              {t("download.hero.lead")}
            </p>

            <div
              className="dl-hero__stores"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              <Button
                href={APP_STORE_URL}
                icon="smartphone"
                className="dl-store"
              >
                <span className="dl-store__text">
                  <small>{t("download.hero.downloadFor")}</small>
                  <strong>{t("download.hero.iphone")}</strong>
                </span>
              </Button>

              <Button
                href={PLAY_STORE_URL}
                icon="smartphone"
                className="dl-store"
              >
                <span className="dl-store__text">
                  <small>{t("download.hero.downloadFor")}</small>
                  <strong>{t("download.hero.android")}</strong>
                </span>
              </Button>
            </div>

            <form
              className="dl-sms"
              data-aos="fade-up"
              data-aos-delay="350"
              onSubmit={onSubmit}
              noValidate
            >
              <p className="dl-sms__label">{t("download.hero.textLabel")}</p>

              <div className="dl-sms__row">
                <div className="dl-sms__field" dir="ltr">
                  <span className="dl-sms__code">{COUNTRY_CODE}</span>

                  <label htmlFor={inputId} className="dl-sr-only">
                    {t("download.hero.phoneLabel")}
                  </label>

                  <input
                    id={inputId}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="71 --- ---"
                    value={phone}
                    maxLength={12}
                    disabled={status === "sending"}
                    onChange={(e) => {
                      const numbers = e.target.value.replace(/\D/g, "");

                      setPhone(numbers);

                      if (status !== "idle") {
                        setStatus("idle");
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        !/[0-9]/.test(e.key) &&
                        ![
                          "Backspace",
                          "Delete",
                          "ArrowLeft",
                          "ArrowRight",
                          "Tab",
                          "Home",
                          "End",
                        ].includes(e.key) &&
                        !e.ctrlKey &&
                        !e.metaKey
                      ) {
                        e.preventDefault();
                      }
                    }}
                    aria-invalid={status === "invalid"}
                  />
                </div>

                <Button
                  type="submit"
                  className="dl-sms__send"
                  disabled={status === "sending"}
                >
                  {status === "sending"
                    ? "Sending..."
                    : t("download.hero.sendLink")}
                </Button>
              </div>

              <p className="dl-sms__note" role="status" key={status}>
                {["sent", "invalid", "failed"].includes(status)
                  ? t(`download.hero.${status}`)
                  : t("download.hero.privacy")}
              </p>
            </form>
          </div>

          <div
            className="dl-hero__visual"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <img
              className="dl-hero__phone"
              src={PHONE_IMAGES[lang]}
              alt={t("homeHero.imageAlt")}
            />

            <div className="dl-qr">
              <img
                src={QR_IMAGE}
                alt={t("download.hero.qrAlt")}
                width="88"
                height="88"
              />

              <p>{t("download.hero.scan")}</p>
            </div>
          </div>
        </div>
      </section>

      <DownloadNeeds />

      <DownloadMinute />
    </>
  );
}
