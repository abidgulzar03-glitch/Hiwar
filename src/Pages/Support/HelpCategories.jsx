import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import {
  CATEGORY_IDS,
  CATEGORY_ICONS,
  categoryHref,
  articleHref,
} from "./HelpData";

export default function HelpCategories() {
  const { t } = useTranslation();

  return (
    <section className="help-categories" id="help-results">
      <ul className="container help-categories__grid">
        {CATEGORY_IDS.map((id) => (
          <li key={id} className="card help-cat">
            <span className="help-cat__icon">
              <Icon name={CATEGORY_ICONS[id]} size={18} />
            </span>
            <h2 className="help-cat__title">
              <a href={categoryHref(id)}>{t(`help.categories.${id}.title`)}</a>
            </h2>
            <p className="help-cat__count">
              {t(`help.categories.${id}.count`)}
            </p>
            <ul className="help-cat__links">
              {t(`help.categories.${id}.links`, { returnObjects: true }).map(
                (link, i) => (
                  <li key={link}>
                    <a href={articleHref(id, i)}>{link}</a>
                  </li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
