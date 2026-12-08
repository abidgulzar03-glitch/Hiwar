import { useTranslation } from "react-i18next";
import "./ConversationFlowing.css";

const ICONS = [
  <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  <path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.3A3.9 3.9 0 0 1 17 18M12 11v8m-3-3 3 3 3-3" />,
  <path d="M3 11v2M6.5 9v6M10 6v12M13.5 3v18M17 8v8M20.5 11v2" />,
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20c0-3.5 2.5-5.5 6-5.5s6 2 6 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.8 3 2.6 3 5.2" />
  </>,
  <path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7" />,
  <path d="m2 19 6-14 6 14M4.5 14h7M14.5 19l3.5-8 3.5 8M15.8 16.5h4.4" />,
];

export default function ConversationFlowing({ lang = "en" }) {
  const { t: translate } = useTranslation();

  const t = translate("conversationFlowing", {
    lng: lang,
    returnObjects: true,
  });

  return (
    <section className="flow" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="container">
        <h2
          className="flow__title"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-once="false"
        >
          {t.title}
        </h2>

        <ul className="flow__grid">
          {t.items.map((item, i) => (
            <li
              key={item.title}
              className="flow__item"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={i * 120}
              data-aos-once="false"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[i]}
              </svg>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
