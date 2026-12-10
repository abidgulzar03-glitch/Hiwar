import { useTranslation } from "react-i18next";
import { Icon, Chip } from "../../Components/ui";

const scrollToResults = () =>
  document
    .getElementById("help-results")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function HelpHero({ query, onQuery }) {
  const { t } = useTranslation();

  const submit = (e) => {
    e.preventDefault();
    scrollToResults();
  };
  const pick = (label) => {
    onQuery(label);
    scrollToResults();
  };

  return (
    <section className="help-hero">
      <div className="container help-hero__inner">
        <h1 className="help-hero__title" data-aos="fade-up">
          {t("help.hero.title")}
        </h1>

        <form
          className="help-search"
          role="search"
          data-aos="fade-up"
          data-aos-delay="100"
          onSubmit={submit}
        >
          <Icon name="search" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={t("help.hero.placeholder")}
            aria-label={t("help.hero.placeholder")}
          />
          <button type="submit" className="btn help-search__btn">
            {t("help.hero.button")}
          </button>
        </form>

        <div
          className="help-hero__popular"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <span>{t("help.hero.popular")}</span>
          <ul>
            {t("help.hero.chips", { returnObjects: true }).map((label, i) => (
              <li key={label} data-aos="zoom-in" data-aos-delay={250 + i * 50}>
                <Chip as="button" type="button" onClick={() => pick(label)}>
                  {label}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
