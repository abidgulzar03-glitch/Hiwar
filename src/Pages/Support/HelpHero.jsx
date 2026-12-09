import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon, Chip } from "../../Components/ui";

export default function HelpHero({ query, onQuery }) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(query);

  const change = (v) => {
    setDraft(v);
    onQuery(v);
  };
  const submit = (e) => {
    e.preventDefault();
    onQuery(draft);
    document
      .getElementById("help-results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const pick = (label) => {
    change(label);
    document
      .getElementById("help-results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="help-hero">
      <div className="container help-hero__inner">
        <h1 className="help-hero__title">{t("help.hero.title")}</h1>

        <form className="help-search" role="search" onSubmit={submit}>
          <Icon name="search" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => change(e.target.value)}
            placeholder={t("help.hero.placeholder")}
            aria-label={t("help.hero.placeholder")}
          />
          <button type="submit" className="btn help-search__btn">
            {t("help.hero.button")}
          </button>
        </form>

        <div className="help-hero__popular">
          <span>{t("help.hero.popular")}</span>
          <ul>
            {t("help.hero.chips", { returnObjects: true }).map((label) => (
              <li key={label}>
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
