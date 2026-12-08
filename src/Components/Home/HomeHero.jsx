import { useTranslation } from "react-i18next";
import { Icon, Button } from "../ui";
import "../ui/ui.css";
import "./HomeHero.css";

const FEATURE_ICONS = ["languages", "cloud", "zap", "lock"];

function TwoLines({ text }) {
  if (String(text).includes("\n")) {
    const [first, ...rest] = String(text).split("\n");

    return (
      <>
        {first}
        <br />
        {rest.join(" ")}
      </>
    );
  }

  const words = String(text).split(" ");

  if (words.length < 2) return text;

  const total = text.length;
  let best = 1;
  let bestDiff = Infinity;
  let len = 0;

  for (let i = 1; i < words.length; i++) {
    len += words[i - 1].length + 1;
    const diff = Math.abs(total / 2 - len);

    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }

  return (
    <>
      {words.slice(0, best).join(" ")}
      <br />
      {words.slice(best).join(" ")}
    </>
  );
}

function Arrow({ flip }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const SIDES = [
  {
    tone: "green",
    dir: "ltr",
    lang: "en",
    initial: "L",
    earKey: "leftEar",
    langKey: "english",
    meter: "/Home/En/level-meter-left-cedar.svg",
    blocks: [
      { kind: "says", textKey: "conversation.left.says" },
      { kind: "hears", textKey: "conversation.left.hears" },
    ],
  },
  {
    tone: "magenta",
    dir: "rtl",
    lang: "ar",
    initial: "R",
    earKey: "rightEar",
    langKey: "arabic",
    meter: "/Home/En/level-meter-right-bougainvillea.svg",
    blocks: [
      { kind: "hears", textKey: "conversation.right.hears" },
      { kind: "says", textKey: "conversation.right.says" },
    ],
  },
];

function Side({
  tone,
  dir,
  lang,
  initial,
  earKey,
  langKey,
  meter,
  blocks,
  t,
  translate,
  uiLang,
}) {
  const isGreen = tone === "green";

  return (
    <div
      className={`hero__side hero__side--${tone}`}
      dir={dir}
      lang={lang}
      data-aos={isGreen ? "fade-right" : "fade-left"}
      data-aos-duration="1000"
      data-aos-once="false"
    >
      <header className="hero__side-head">
        <span className="hero__avatar">{initial}</span>

        <span className="hero__side-who">
          <small lang={uiLang}>
            <bdi>{t[earKey]}</bdi>
          </small>

          <strong lang={uiLang}>
            <bdi>{t[langKey]}</bdi>
          </strong>
        </span>
      </header>

      {blocks.map((b, index) => (
        <div
          key={b.kind}
          className={`hero__block hero__block--${b.kind}`}
          data-aos="fade-up"
          data-aos-delay={String(150 + index * 150)}
          data-aos-once="false"
        >
          <span className="hero__block-label" lang={uiLang}>
            <Icon name={b.kind === "says" ? "mic" : "ear"} size={12} />
            {t[b.kind]}
          </span>

          <p className="hero__block-text" lang={lang}>
            <TwoLines
              text={translate(`homeHero.${b.textKey}`, {
                lng: lang,
              })}
            />
          </p>

          {b.kind === "says" && (
            <img
              className="hero__meter"
              src={meter}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function HomeHero({ lang = "en" }) {
  const { t: translate } = useTranslation();

  const t = translate("homeHero", {
    lng: lang,
    returnObjects: true,
  });

  const isAr = lang === "ar";

  return (
    <section className="hero" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="hero__inner">
        <h1
          className="hero__title"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-once="false"
        >
          {t.title[0]}
          <br />
          {t.title[1]}
        </h1>

        <p
          className="hero__lead"
          data-aos="fade-up"
          data-aos-delay="150"
          data-aos-duration="900"
          data-aos-once="false"
        >
          {t.lead}
        </p>

        <div
          className="hero__cta row"
          data-aos="fade-up"
          data-aos-delay="250"
          data-aos-once="false"
        >
          <Button href="#get" icon="download">
            {t.get}
          </Button>

          <Button
            href="#demo"
            variant="ghost"
            icon="play"
            iconSize={12}
            iconFilled
          >
            {t.demo}
          </Button>
        </div>

        <small
          className="hero__note"
          data-aos="fade-up"
          data-aos-delay="350"
          data-aos-once="false"
        >
          {t.note}
        </small>

        <div className="hero__stage">
          <Side {...SIDES[0]} t={t} translate={translate} uiLang={lang} />

          <Side {...SIDES[1]} t={t} translate={translate} uiLang={lang} />

          <div className="hero__phone" aria-hidden="true">
            <div
              className="hero__phone-frame"
              data-aos="zoom-in"
              data-aos-delay="300"
              data-aos-duration="1000"
              data-aos-once="false"
            >
              <img
                className="hero__phone-img"
                src={
                  isAr
                    ? "/Home/Ar/how-step-4-talk@2x.png"
                    : "/Home/En/Homeheromobile.jpg"
                }
                alt=""
              />

              <span className="hero__badge hero__badge--left">
                EN <Arrow /> AR
              </span>

              <span className="hero__badge hero__badge--right">
                EN <Arrow flip /> AR
              </span>
            </div>
          </div>
        </div>

        <ul
          className="hero__features"
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-duration="900"
          data-aos-once="false"
        >
          {t.features.map((text, i) => (
            <li
              key={FEATURE_ICONS[i]}
              data-aos="fade-up"
              data-aos-delay={String(100 + i * 100)}
              data-aos-once="false"
            >
              <Icon name={FEATURE_ICONS[i]} size={14} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
