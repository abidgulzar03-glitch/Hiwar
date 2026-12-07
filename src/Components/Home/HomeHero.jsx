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
  return (
    <div className={`hero__side hero__side--${tone}`} dir={dir} lang={lang}>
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

      {blocks.map((b) => (
        <div key={b.kind} className={`hero__block hero__block--${b.kind}`}>
          <span className="hero__block-label" lang={uiLang}>
            <Icon name={b.kind === "says" ? "mic" : "ear"} size={12} />
            {t[b.kind]}
          </span>

          <p className="hero__block-text" lang={lang}>
            <TwoLines
              text={translate(`homeHero.${b.textKey}`, { lng: lang })}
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

  const t = translate("homeHero", { lng: lang, returnObjects: true });

  const isAr = lang === "ar";

  return (
    <section className="hero" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="hero__inner">
        <h1 className="hero__title">
          {t.title[0]}
          <br />
          {t.title[1]}
        </h1>

        <p className="hero__lead">{t.lead}</p>

        <div className="hero__cta row">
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

        <small className="hero__note">{t.note}</small>

        <div className="hero__stage">
          <Side {...SIDES[0]} t={t} translate={translate} uiLang={lang} />
          <Side {...SIDES[1]} t={t} translate={translate} uiLang={lang} />

          <div className="hero__phone" aria-hidden="true">
            <div className="hero__phone-frame">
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

        <ul className="hero__features">
          {t.features.map((text, i) => (
            <li key={FEATURE_ICONS[i]}>
              <Icon name={FEATURE_ICONS[i]} size={14} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
