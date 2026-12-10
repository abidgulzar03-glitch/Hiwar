import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";
import OurMission from "./OurMission";
import WhyWeStarted from "./WhyWeStarted";
import WhatWeBelieve from "./WhatWeBelieve";
import HelpUsBuild from "./HelpUsBuild";
import PressMedia from "./PressMedia";

const TONES = ["green", "magenta", "sun"];

export default function About() {
  const { t } = useTranslation();
  const greetings = t("about.greetings", { returnObjects: true });

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      easing: "ease-out-quart",
      once: false,
      mirror: true,
      offset: 60,
      throttleDelay: 60,
      disable: reduceMotion,
    });
  }, []);

  return (
    <main className="about">
      <section className="about-hero">
        <div className="about-hero__inner">
          <ul className="about-greetings">
            {greetings.map((g, i) => (
              <li
                className="about-greeting"
                data-tone={TONES[i]}
                data-aos="fade-up"
                data-aos-delay={i * 120}
                key={g.label}
              >
                <span className="about-greeting__label">{g.label}</span>
                <span className="about-greeting__word" lang={g.lang} dir="auto">
                  {g.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="about-intro">
            <h1 className="about-intro__title" data-aos="fade-up">
              {t("about.title")}
            </h1>
            <p
              className="about-intro__text"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {t("about.text")}
            </p>
          </div>
        </div>
      </section>

      <OurMission />
      <WhyWeStarted />
      <WhatWeBelieve />
      <HelpUsBuild />
      <PressMedia />
    </main>
  );
}
