import { useState } from "react";
import { useTranslation } from "react-i18next";
import Understands from "./Understand";
import Translation from "./Translation";
import KeepTalking from "./KeepTalking";
import EveryWord from "./EveryWord";
import ClearInCafes from "./ClearInCafes";
import PrivateByDefault from "./PrivateByDefault";
import SmallThings from "./SmallThings";
import WhyEarbuds from "./WhyEarbuds";
import DownloadCta from "../HowItWorks/DownloadCta";
import "./Features.css";

const FILTERS = [
  "dialects",
  "realtime",
  "offline",
  "transcripts",
  "noise",
  "privacy",
];

export default function Features() {
  const { t: translate, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "en";
  const t = translate("features", { lng: lang, returnObjects: true });

  const [active, setActive] = useState(FILTERS[0]);

  return (
    <>
      <section
        className="features"
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="container">
          <header className="features__hero">
            <h1 className="features__title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h1>

            <p className="features__lead">{t.lead}</p>

            <div className="features__filters" role="tablist">
              {FILTERS.map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active === key}
                  className={`chip features__chip${
                    active === key ? " chip--dark" : ""
                  }`}
                  onClick={() => setActive(key)}
                >
                  {t.filters[key]}
                </button>
              ))}
            </div>
          </header>
        </div>
      </section>

      <Understands lang={lang} />
      <Translation lang={lang} />
      <KeepTalking lang={lang} />
      <EveryWord lang={lang} />
      <ClearInCafes lang={lang} />
      <PrivateByDefault lang={lang} />
      <SmallThings lang={lang} />
      <WhyEarbuds lang={lang} />
      <DownloadCta />
    </>
  );
}
