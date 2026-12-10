import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import { Icon } from "../../Components/ui";
import { INITIAL_ROWS } from "./LanguagesData";
import "./AllLanguages.css";

const KEY = "languagesPage.table";
const COLUMNS = ["language", "native", "voice", "offline", "size"];
const EMPTY = [];

export default function AllLanguages({ languages = EMPTY }) {
  const { t } = useTranslation();
  const [expandedFor, setExpandedFor] = useState(null);

  const showAll = expandedFor === languages;
  const total = languages.length;

  const rows = showAll ? languages : languages.slice(0, INITIAL_ROWS);

  // Rows are added/removed by search and "show all": re-scan for data-aos
  useEffect(() => {
    AOS.refreshHard();
  }, [rows.length]);

  const tick = (label) => (
    <span className="all-lang__tick" role="img" aria-label={label}>
      <Icon name="check" size={12} aria-hidden="true" />
    </span>
  );

  return (
    <section className="all-lang">
      <div className="container">
        <div className="all-lang__head" data-aos="fade-up">
          <h2>{t(`${KEY}.title`)}</h2>

          <p className="all-lang__count" aria-live="polite">
            {t(`${KEY}.showing`, { shown: rows.length, total })}
          </p>
        </div>

        {total > 0 ? (
          <>
            <div
              className="all-lang__scroll"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <table className="all-lang__table">
                <thead>
                  <tr>
                    {COLUMNS.map((column) => (
                      <th scope="col" key={column}>
                        {t(`${KEY}.${column}`)}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.map((language, i) => {
                    const hasOffline = language.size != null;

                    return (
                      // Opacity-only on rows: transforms on <tr> are unreliable
                      <tr
                        key={language.code}
                        data-aos="fade"
                        data-aos-delay={(i % 8) * 40}
                      >
                        <th scope="row">
                          {t(`languagesPage.names.${language.code}`)}
                        </th>

                        <td>
                          <bdi lang={language.code}>{language.native}</bdi>
                        </td>

                        <td>{tick(t(`${KEY}.yes`))}</td>

                        <td>
                          {hasOffline
                            ? tick(t(`${KEY}.yes`))
                            : t(`${KEY}.soon`)}
                        </td>

                        <td>
                          <bdi dir="ltr">
                            {hasOffline ? `${language.size} MB` : "—"}
                          </bdi>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {total > INITIAL_ROWS && (
              <button
                type="button"
                className="btn btn--ghost all-lang__more"
                data-aos="fade-up"
                aria-expanded={showAll}
                onClick={() => setExpandedFor(showAll ? null : languages)}
              >
                {showAll
                  ? t(`${KEY}.showLess`, { defaultValue: "Show less" })
                  : t(`${KEY}.showAll`, {
                      total,
                      defaultValue: `Show all ${total} languages`,
                    })}
              </button>
            )}
          </>
        ) : (
          <p className="lang-empty">
            {t("languagesPage.noResults", "No languages found.")}
          </p>
        )}
      </div>
    </section>
  );
}
