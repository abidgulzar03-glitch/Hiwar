import { useState } from "react";
import { useTranslation, Trans } from "react-i18next";
import { ChevronRight } from "lucide-react";
import "./HowItWorks.css";
import InstallHiwar from "./InstallHiwar";
import PairAirpods from "./PairAirpods";
import ChooseWho from "./ChooseWho";
import HandOver from "./HandOver";
import WhatHappens from "./WhatHappens";
import PickMode from "./PickMode";
import WhatYouNeed from "./WhatYouNeed";
import Tips from "./Tips";
import DownloadCta from "./DownloadCta";

export default function HowItWorks() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(null);

  const title = t("howItWorks.title", { returnObjects: true });
  const steps = t("howItWorks.steps", { returnObjects: true });

  return (
    <>
      <section
        className="section hiw"
        id="how-it-works"
        lang={i18n.language}
        dir={i18n.dir()}
      >
        <div className="container hiw__inner">
          <div className="hiw__intro" data-aos="fade-up">
            <h2 className="section__title hiw__title">
              {title.map((_, i) => (
                <span key={i} className="hiw__line">
                  <Trans
                    i18nKey={`howItWorks.title.${i}`}
                    components={{ hl: <mark className="hiw__hl" /> }}
                  />
                </span>
              ))}
            </h2>

            <p className="section__text hiw__subtitle">
              <Trans
                i18nKey="howItWorks.subtitle"
                components={{ speech: <span className="speech" /> }}
              />
            </p>
          </div>

          <ol className="hiw__steps">
            {steps.map((step, i) => {
              const isOpen = open === i;

              return (
                <li
                  key={step.title}
                  className="hiw__step"
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                >
                  <button
                    type="button"
                    className="hiw__row"
                    aria-expanded={isOpen}
                    aria-controls={`hiw-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="hiw__num">{i + 1}</span>
                    <span className="hiw__label">{step.title}</span>
                    <ChevronRight
                      size={16}
                      className="hiw__chev"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`hiw-panel-${i}`}
                    className="hiw__panel"
                    data-open={isOpen}
                  >
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <InstallHiwar />
      <PairAirpods />
      <ChooseWho />
      <HandOver />
      <WhatHappens />
      <PickMode />
      <WhatYouNeed />
      <Tips />
      <DownloadCta />
    </>
  );
}
