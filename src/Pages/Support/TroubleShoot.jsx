import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import { CONTACT } from "./HelpData";

export default function Troubleshoot() {
  const { t } = useTranslation();
  const [answer, setAnswer] = useState(null);

  return (
    <aside
      className="trouble"
      id="status"
      data-aos="fade-up"
      data-aos-delay="150"
    >
      <span className="chip chip--magenta trouble__badge">
        {t("help.trouble.badge")}
      </span>
      <h3 className="trouble__title">{t("help.trouble.title")}</h3>

      <ol className="trouble__steps">
        {t("help.trouble.steps", { returnObjects: true }).map((s, i) => (
          <li key={i}>
            <span className="trouble__num">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <div className="trouble__foot" aria-live="polite">
        {answer === "yes" ? (
          <p className="trouble__thanks">
            <Icon name="check" size={16} /> {t("help.trouble.thanks")}
          </p>
        ) : (
          <>
            <span className="trouble__q">{t("help.trouble.question")}</span>
            <div className="trouble__btns">
              <button
                type="button"
                className="trouble__btn trouble__btn--yes"
                onClick={() => setAnswer("yes")}
              >
                {t("help.trouble.yes")}
              </button>
              <a className="trouble__btn" href={CONTACT.chat}>
                {t("help.trouble.no")}
              </a>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
