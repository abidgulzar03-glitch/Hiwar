import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import Troubleshoot from "./TroubleShoot";
import { popularHref } from "./HelpData";

export default function PopularArticles() {
  const { t } = useTranslation();

  return (
    <section className="help-popular">
      <div className="container help-popular__inner">
        <div>
          <h2 className="help-popular__title">{t("help.popular.title")}</h2>
          <ul className="help-list">
            {t("help.popular.items", { returnObjects: true }).map(
              (title, i) => (
                <li key={title}>
                  <a href={popularHref(i)} className="help-list__row">
                    <span>{title}</span>
                    <Icon
                      name="chevronLeft"
                      size={16}
                      className="help-list__arrow"
                    />
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
        <Troubleshoot />
      </div>
    </section>
  );
}
