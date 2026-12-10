import { Link } from "react-router-dom";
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
          <h2 className="help-popular__title" data-aos="fade-up">
            {t("help.popular.title")}
          </h2>
          <ul className="help-list">
            {t("help.popular.items", { returnObjects: true }).map(
              (title, i) => (
                <li
                  key={title}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(100 + i * 70, 600)}
                >
                  <Link to={popularHref(i)} className="help-list__row">
                    <span>{title}</span>
                    <Icon
                      name="chevronRight"
                      size={16}
                      className="help-list__arrow"
                    />
                  </Link>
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
