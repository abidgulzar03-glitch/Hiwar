import { useTranslation } from "react-i18next";
import { Button, Card, Icon } from "../../Components/ui";
import "./PressMedia.css";

export default function PressMedia() {
  const { t } = useTranslation();
  const email = t("about.press.media.email");

  return (
    <section className="press-media">
      <div className="press-media__inner">
        <div className="press-media__item" data-aos="fade-up">
          <Card className="press-card">
            <Icon name="download" size={22} />
            <h3 className="press-card__title">{t("about.press.kit.title")}</h3>
            <p className="press-card__text">{t("about.press.kit.text")}</p>
            <Button
              href="/downloads/hiwar-press-kit.zip"
              download
              className="press-card__button"
            >
              {t("about.press.kit.cta")}
            </Button>
          </Card>
        </div>

        <div
          className="press-media__item"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Card className="press-card">
            <Icon name="mail" size={22} />
            <h3 className="press-card__title">
              {t("about.press.media.title")}
            </h3>
            <p className="press-card__text">{t("about.press.media.text")}</p>
            <a className="press-card__mail" href={`mailto:${email}`} dir="ltr">
              {email}
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
}
