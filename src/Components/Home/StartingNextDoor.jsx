import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Chip } from "../ui";
import "./StartingNextDoor.css";

const LANGUAGES = [
  { code: "en", name: "English", channel: "left" },
  { code: "ar", name: "العربية", channel: "right" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
  { code: "tr", name: "Türkçe" },
  { code: "hy", name: "Հայերեն" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "fa", name: "فارسی" },
  { code: "el", name: "Ελληνικά" },
  { code: "hi", name: "हिन्दी" },
  { code: "ur", name: "اردو" },
  { code: "bn", name: "বাংলা" },
  { code: "zh", name: "中文" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "tl", name: "Tagalog" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "sw", name: "Kiswahili" },
  { code: "nl", name: "Nederlands" },
  { code: "pl", name: "Polski" },
  { code: "sv", name: "Svenska" },
  { code: "ro", name: "Română" },
  { code: "cs", name: "Čeština" },
  { code: "hu", name: "Magyar" },
  { code: "he", name: "עברית" },
  { code: "th", name: "ไทย" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "ms", name: "Bahasa Melayu" },
  { code: "da", name: "Dansk" },
  { code: "no", name: "Norsk" },
  { code: "fi", name: "Suomi" },
  { code: "bg", name: "Български" },
  { code: "sr", name: "Srpski" },
  { code: "hr", name: "Hrvatski" },
  { code: "sk", name: "Slovenčina" },
  { code: "ta", name: "தமிழ்" },
  { code: "te", name: "తెలుగు" },
  { code: "pa", name: "ਪੰਜਾਬੀ" },
  { code: "am", name: "አማርኛ" },
  { code: "ha", name: "Hausa" },
  { code: "ca", name: "Català" },
];

const VISIBLE_COUNT = 24;

export default function StartingNextDoor({ languagesHref = "/languages" }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const raw = t("startingNextDoor.title", { returnObjects: true });
  const title = Array.isArray(raw) ? raw : [raw];

  const visible = expanded ? LANGUAGES : LANGUAGES.slice(0, VISIBLE_COUNT);

  const remaining = LANGUAGES.length - VISIBLE_COUNT;

  return (
    <section className="section section--mist next-door">
      <div className="container next-door__layout">
        <div
          className="section__head section__head--stacked next-door__intro"
          data-aos="fade-right"
          data-aos-duration="900"
          data-aos-once="false"
        >
          <h2 className="section__title">
            {title.map((line, i) => (
              <span
                key={i}
                className={`next-door__line${i === 1 ? " next-door__line--highlight" : ""}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <p className="section__text">{t("startingNextDoor.text")}</p>

          <Button
            variant="ghost"
            href={languagesHref}
            className="next-door__cta"
          >
            {t("startingNextDoor.cta")}
          </Button>
        </div>

        <ul
          className="tags next-door__languages"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay="150"
          data-aos-once="false"
        >
          {visible.map(({ code, name, channel }, index) => (
            <li
              key={code}
              data-aos="zoom-in"
              data-aos-duration="500"
              data-aos-delay={(index % 8) * 60}
              data-aos-once="false"
            >
              <Chip channel={channel} lang={code}>
                {name}
              </Chip>
            </li>
          ))}

          <li>
            <button
              type="button"
              className="chip chip--dark next-door__toggle"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded
                ? t("startingNextDoor.less")
                : t("startingNextDoor.more", { count: remaining })}
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
