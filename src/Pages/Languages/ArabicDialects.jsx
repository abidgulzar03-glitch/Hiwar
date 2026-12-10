import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui/index.js";
import { DIALECTS } from "./LanguagesData.js";
import "./ArabicDialects.css";

export default function ArabicDialects({ onlyNew = false }) {
  const { t } = useTranslation();
  const key = "languagesPage.dialects";
  const items = onlyNew ? DIALECTS.filter((d) => d.isNew) : DIALECTS;

  return (
    <section className="dialects">
      <div className="container">
        <div className="dialects__head">
          <div>
            <h2 data-aos="fade-up">{t(`${key}.title`)}</h2>
            <p
              className="dialects__text"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t(`${key}.text`)}
            </p>
          </div>

          <ul
            className="dialects__legend"
            data-aos="fade-up"
            data-aos-delay="150"
          >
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
          {items.map((d, i) => (
            <li
              className="dialect"
              data-new={d.isNew || undefined}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 70}
              key={d.id}
            >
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
