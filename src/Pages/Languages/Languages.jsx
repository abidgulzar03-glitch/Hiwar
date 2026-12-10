import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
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

  // Sections mount/unmount when the filter changes: re-scan for data-aos
  useEffect(() => {
    AOS.refreshHard();
  }, [filter]);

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
              <span data-aos="fade-up">{t("languagesPage.hero.line1")}</span>
              <span data-aos="fade-up" data-aos-delay="100">
                {t("languagesPage.hero.line2")}
              </span>
            </h1>

            <p
              className="lang-hero__text"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {t("languagesPage.hero.text")}
            </p>

            <form
              className="lang-search"
              role="search"
              data-aos="fade-up"
              data-aos-delay="300"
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
              {Object.entries(FILTER_COUNTS).map(([key, count], i) => (
                // Static wrapper carries AOS; the Chip's className changes on click
                <span
                  key={key}
                  className="lang-filters__item"
                  data-aos="zoom-in"
                  data-aos-delay={400 + i * 50}
                >
                  <Chip
                    as="button"
                    type="button"
                    variant={filter === key ? "dark" : undefined}
                    aria-pressed={filter === key}
                    onClick={() => {
                      setFilter(key);
                      setQuery("");
                    }}
                  >
                    {t(`languagesPage.filters.${key}`)} {count}
                  </Chip>
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      {showDialects && <ArabicDialects />}

      {showNewDialects && <ArabicDialects onlyNew />}

      {showLanguages && <AllLanguages languages={filteredLanguages} />}

      <RequestLanguage />
    </>
  );
}
