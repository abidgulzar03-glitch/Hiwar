import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Careers.css";

const list = (v) => (Array.isArray(v) ? v : []);

export default function Careers({ lang = "en" }) {
  const { t } = useTranslation();
  const tr = (key, opts) => t(`careersPage.${key}`, { lng: lang, ...opts });
  const [team, setTeam] = useState("all");

  const heroTitle = list(tr("hero.title", { returnObjects: true }));
  const values = list(tr("why.items", { returnObjects: true }));

  const roles = list(
    t("about.careers.roles", { lng: lang, returnObjects: true }),
  );
  const teams = [...new Set(roles.map((r) => r.team))];
  const visible = team === "all" ? roles : roles.filter((r) => r.team === team);

  return (
    <main className="careers" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* 1. Hero */}
      <section className="careers-hero section section--mist">
        <div className="container careers-hero__inner">
          <p className="careers-eyebrow" data-aos="fade-up">
            {tr("hero.eyebrow")}
          </p>
          <h1
            className="careers-hero__title"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {heroTitle.map((line) => (
              <span key={line} className="careers-hero__line">
                {line}
              </span>
            ))}
          </h1>
          <p
            className="careers-hero__lead"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {tr("hero.lead")}
          </p>
          <a
            href="#open-roles"
            className="btn btn--primary"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {tr("hero.cta")}
          </a>
        </div>
      </section>

      {/* 2. What we believe */}
      <section className="section">
        <div className="container">
          <h2 className="careers-title" data-aos="fade-up">
            {tr("why.title")}
          </h2>
          <ul className="careers-grid">
            {values.map(({ title, text }, i) => (
              <li
                key={title}
                className="careers-card"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Open roles */}
      <section id="open-roles" className="section section--mist">
        <div className="container">
          <h2 className="careers-title" data-aos="fade-up">
            {tr("roles.title")}
          </h2>

          <div
            className="careers-filters"
            data-aos="fade-up"
            role="group"
            aria-label={tr("roles.filter")}
          >
            {["all", ...teams].map((name) => (
              <button
                key={name}
                type="button"
                className={`careers-chip${team === name ? " is-active" : ""}`}
                aria-pressed={team === name}
                onClick={() => setTeam(name)}
              >
                {name === "all" ? tr("roles.all") : name}
              </button>
            ))}
          </div>

          <ul
            className="careers-roles__list"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {visible.map(({ title, team: roleTeam, location }) => (
              <li key={title} className="careers-role">
                <div>
                  <h3>{title}</h3>
                  <p>
                    {roleTeam} · {location}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="btn btn--ghost"
                  onClick={() => window.scrollTo({ top: 0 })}
                >
                  {tr("roles.apply")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
