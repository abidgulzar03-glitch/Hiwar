import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import { CATEGORY_IDS, CATEGORY_ICONS } from "./HelpData";

const ANCHORS = { start: "setup", earbuds: "compatibility" };

export default function HelpCategories() {
  const { t } = useTranslation();

  return (
    <section className="help-categories" id="help-results">
      <ul className="container help-categories__grid">
        {CATEGORY_IDS.map((id) => (
          <li
            key={id}
            id={ANCHORS[id]}
            className="card help-cat"
            data-aos="fade-up"
          >
            <span className="help-cat__icon">
              <Icon name={CATEGORY_ICONS[id]} size={18} />
            </span>

            <h2 className="help-cat__title">
              <Link to="/help">{t(`help.categories.${id}.title`)}</Link>
            </h2>

            <p className="help-cat__count">
              {t(`help.categories.${id}.count`)}
            </p>

            <ul className="help-cat__links">
              {t(`help.categories.${id}.links`, {
                returnObjects: true,
              }).map((link) => (
                <li key={link}>
                  <Link to="/help">{link}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
