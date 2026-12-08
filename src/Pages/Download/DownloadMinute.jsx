import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import "./DownloadMinute.css";

export default function DownloadMinute() {
  const { t } = useTranslation();

  const steps = t("download.firstMinute.steps", {
    returnObjects: true,
  });

  const news = t("download.whatsNew.items", {
    returnObjects: true,
  });

  return (
    <section className="section section--mist dl-minute">
      <div className="container dl-minute__inner">
        <div>
          <h2 className="section__title dl-section-title">
            {t("download.firstMinute.title")}
          </h2>

          <ol className="dl-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="dl-steps__num" aria-hidden="true">
                  {i + 1}
                </span>

                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="dl-news">
          <header>
            <h3>{t("download.whatsNew.title")}</h3>

            <span className="dl-news__badge">
              {t("download.whatsNew.version")}
            </span>
          </header>

          <ul>
            {news.map((n, i) => (
              <li key={i}>
                <span className="dl-news__tick" aria-hidden="true">
                  <Check size={10} strokeWidth={3} />
                </span>
                {n}
              </li>
            ))}
          </ul>

          <Link to="/release-notes" className="dl-news__link">
            {t("download.whatsNew.notes")}
          </Link>
        </aside>
      </div>
    </section>
  );
}
