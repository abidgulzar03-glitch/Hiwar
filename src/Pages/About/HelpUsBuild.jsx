import { useTranslation } from "react-i18next";
import { Button, Icon } from "../../Components/ui";
import "./HelpUsBuild.css";

export default function HelpUsBuild() {
  const { t } = useTranslation();
  const roles = t("about.careers.roles", { returnObjects: true });

  return (
    <section className="help-us-build">
      <div className="help-us-build__inner">
        <div className="help-us-build__head">
          <div>
            <h2 className="help-us-build__title">{t("about.careers.title")}</h2>
            <p className="help-us-build__text">{t("about.careers.text")}</p>
          </div>
          <Button
            href="/careers"
            variant="ghost"
            className="help-us-build__cta"
          >
            {t("about.careers.cta")}
          </Button>
        </div>

        <ul className="help-us-build__list">
          {roles.map((role) => (
            <li key={role.title}>
              <a className="role" href="/careers">
                <span className="role__title">{role.title}</span>
                <span className="role__meta">{role.team}</span>
                <span className="role__meta">{role.location}</span>
                <Icon name="arrowRight" size={16} className="role__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
