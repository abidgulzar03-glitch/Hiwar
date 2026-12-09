import { useTranslation } from "react-i18next";
import { Eye, MessageSquare, CloudDownload, RefreshCw } from "lucide-react";
import "./Tips.css";

const icons = [Eye, MessageSquare, CloudDownload, RefreshCw];

export default function Tips() {
  const { t, i18n } = useTranslation();
  const items = t("tips.items", { returnObjects: true });

  return (
    <section
      className="section tips"
      id="tips"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="container">
        <h2 className="tips__title" data-aos="fade-up">
          {t("tips.title")}
        </h2>

        <ul className="tips__grid">
          {items.map((item, i) => {
            const Icon = icons[i];

            return (
              <li
                key={item.title}
                className="tips__item"
                data-aos="fade-up"
                data-aos-delay={i * 120}
              >
                <Icon size={20} aria-hidden="true" />

                <h3 className="tips__item-title">{item.title}</h3>

                <p className="tips__item-text">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
