import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Chip, Icon } from "../../Components/ui";
import { LANGUAGES, DIALECTS } from "./LanguagesData";
import ArabicDialects from "./ArabicDialects";
import AllLanguages from "./AllLanguages";
import RequestLanguage from "./RequestLanguage";
import "./Languages.css";

export default function Languages() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const FILTER_COUNTS = {
    all: LANGUAGES.length,
    offline: LANGUAGES.filter((language) => language.size != null).length,
    dialects: DIALECTS.length,
    new: DIALECTS.filter((dialect) => dialect.isNew).length,
  };

  const filteredLanguages = useMemo(() => {
    let result = [...LANGUAGES];

    if (filter === "offline") {
      result = result.filter((language) => language.size != null);
    }

    if (filter === "dialects" || filter === "new") {
      return [];
    }

    if (query.trim()) {
      const search = query.trim().toLowerCase();

      result = result.filter(
        (language) =>
          language.name.toLowerCase().includes(search) ||
          language.native.toLowerCase().includes(search) ||
          language.code.toLowerCase().includes(search),
      );
    }

    return result;
  }, [query, filter]);

  const showDialects = filter === "all" || filter === "dialects";
  const showNewDialects = filter === "new";
  const showLanguages = filter === "all" || filter === "offline";

  return (
    <>
      <main>
        <section className="lang-hero">
          <div className="container">
            <h1 className="lang-hero__title">
              <span>{t("languagesPage.hero.line1")}</span>
              <span>{t("languagesPage.hero.line2")}</span>
            </h1>

            <p className="lang-hero__text">{t("languagesPage.hero.text")}</p>

            <form
              className="lang-search"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <Icon name="search" size={20} />

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("languagesPage.hero.placeholder")}
                aria-label={t("languagesPage.hero.placeholder")}
              />

              <Button type="submit">{t("languagesPage.hero.search")}</Button>
            </form>

            <div className="lang-filters">
              {Object.entries(FILTER_COUNTS).map(([key, count]) => (
                <Chip
                  as="button"
                  type="button"
                  key={key}
                  variant={filter === key ? "dark" : undefined}
                  aria-pressed={filter === key}
                  onClick={() => {
                    setFilter(key);
                    setQuery("");
                  }}
                >
                  {t(`languagesPage.filters.${key}`)} {count}
                </Chip>
              ))}
            </div>
          </div>
        </section>
      </main>

      {showDialects && <ArabicDialects />}

      {showNewDialects && <ArabicDialects onlyNew />}

      {showLanguages && (
        <AllLanguages
          key={`${filter}-${query}`}
          languages={filteredLanguages}
        />
      )}

      <RequestLanguage />
    </>
  );
}
