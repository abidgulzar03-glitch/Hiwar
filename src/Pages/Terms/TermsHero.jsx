import { useTranslation } from "react-i18next";
import { Chip, Icon } from "../../Components/ui";
import "./TermsHero.css";

export default function TermsHero({ lang = "en" }) {
  const { t } = useTranslation();
  const tr = (key) => t(`legal.${key}`, { lng: lang });

  return (
    <section className="section section--mist terms-hero">
      <div className="container">
        <h1 data-aos="fade-up">{tr("terms.title")}</h1>
        <p className="section__text" data-aos="fade-up" data-aos-delay="100">
          {tr("terms.intro")}
        </p>
        <Chip
          as="p"
          className="terms-hero__date"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <Icon name="shieldCheck" size={14} />
          {tr("updatedLabel")}: {tr("updated")}
        </Chip>
      </div>
    </section>
  );
}
