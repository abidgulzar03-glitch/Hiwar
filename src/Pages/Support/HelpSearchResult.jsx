import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import { CONTACT } from "./HelpData";

export default function HelpSearchResults({ query, results, onClear }) {
  const { t } = useTranslation();

  return (
    <section className="help-results" id="help-results" aria-live="polite">
      <div className="container help-results__inner">
        <div className="help-results__head">
          <h2 className="help-results__title">
            {t("help.search.results", { count: results.length, query })}
          </h2>
          <button
            type="button"
            className="help-results__clear"
            onClick={onClear}
          >
            {t("help.search.clear")}
          </button>
        </div>

        {results.length ? (
          <ul className="help-list help-list--results">
            {results.map((a) => (
              <li key={`${a.href}:${a.title}`}>
                <Link to={a.href} className="help-list__row">
                  <span>
                    {a.title}
                    <small>{a.category}</small>
                  </span>
                  <Icon
                    name="chevronRight"
                    size={16}
                    className="help-list__arrow"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="help-results__empty">
            <p>{t("help.search.empty")}</p>
            <a className="help-link" href={CONTACT.chat}>
              {t("help.search.contact")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
