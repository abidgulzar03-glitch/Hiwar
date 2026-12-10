import { Smartphone, Headphones, CloudDownload } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./DownloadNeeds.css";

const NEEDS_ICONS = [Smartphone, Smartphone, Headphones, CloudDownload];

export default function DownloadNeeds() {
  const { t } = useTranslation();
  const needs = t("download.needs.items", { returnObjects: true });

  return (
    <section className="section dl-needs">
      <div className="container">
        <h2 className="section__title dl-section-title" data-aos="fade-up">
          {t("download.needs.title")}
        </h2>

        <ul className="dl-needs__grid">
          {needs.map((item, i) => {
            const Icon = NEEDS_ICONS[i];

            return (
              <li
                key={item.title}
                className="dl-needs__card"
                data-aos="fade-up"
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
