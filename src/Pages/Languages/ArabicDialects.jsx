import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui/index.js";
import { DIALECTS } from "./LanguagesData.js";
import "./ArabicDialects.css";

export default function ArabicDialects() {
  const { t } = useTranslation();
  const key = "languagesPage.dialects";

  return (
    <section className="dialects">
      <div className="container">
        <div className="dialects__head">
          <div>
            <h2>{t(`${key}.title`)}</h2>
            <p className="dialects__text">{t(`${key}.text`)}</p>
          </div>

          <ul className="dialects__legend">
            <li>
              <Icon name="mic" size={16} />
              {t(`${key}.legendVoice`)}
            </li>
            <li>
              <Icon name="cloud" size={16} />
              {t(`${key}.legendOffline`)}
            </li>
          </ul>
        </div>

        <ul className="dialects__grid">
          {DIALECTS.map((d) => (
            <li className="dialect" data-new={d.isNew || undefined} key={d.id}>
              <span className="dialect__letter" lang="ar" aria-hidden="true">
                ع
              </span>

              {d.isNew && (
                <span className="chip chip--sun dialect__badge">
                  {t(`${key}.new`)}
                </span>
              )}

              <h3 className="dialect__name">
                {t(`${key}.items.${d.id}.name`)}
              </h3>

              <p className="dialect__place">
                {t(`${key}.items.${d.id}.place`)}
              </p>

              <div className="dialect__tags">
                <span className="dialect__tag">
                  <Icon name="mic" size={12} />
                  {t(`${key}.voice`)}
                </span>

                <span
                  className="dialect__tag"
                  data-muted={!d.offline || undefined}
                >
                  <Icon name="cloud" size={12} />
                  {t(`${key}.${d.offline ? "offline" : "online"}`)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
