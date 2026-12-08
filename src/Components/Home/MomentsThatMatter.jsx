import { useTranslation } from "react-i18next";
import { Card, Icon } from "../ui";
import "./MomentsThatMatter.css";

const MOMENTS = [
  {
    key: "travel",
    icon: "luggage",
    en: "How much is this scarf?",
    ar: "هيدي بعشرة دولار، بس كرمالك بتمانية.",
  },
  {
    key: "hospitality",
    icon: "bell",
    en: "A table for four, please.",
    ar: "أكيد، تفضلوا من هون.",
  },
  {
    key: "health",
    icon: "heartPulse",
    en: "Take one tablet twice a day, after meals.",
    ar: "يعني حبة الصبح وحبة المسا بعد الأكل؟",
  },
  {
    key: "work",
    icon: "briefcase",
    en: "Can we review the budget on Monday?",
    ar: "تمام، منلتقي نهار الاثنين الساعة عشرة.",
  },
];

export default function MomentsThatMatter() {
  const { t } = useTranslation();

  const raw = t("momentsThatMatter.title", { returnObjects: true });
  const title = Array.isArray(raw) ? raw : [raw];

  return (
    <section className="section moments">
      <div className="container">
        <div
          className="section__head section__head--stacked moments__head"
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-once="false"
        >
          <h2 className="section__title">
            {title.map((line, i) => (
              <span key={i} className="moments__line">
                {line}
              </span>
            ))}
          </h2>
          <p className="section__text">{t("momentsThatMatter.text")}</p>
        </div>

        <ul className="moments__grid">
          {MOMENTS.map(({ key, icon, en, ar }, index) => (
            <li
              key={key}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 120}
              data-aos-once="false"
            >
              <Card className="moments__card">
                <Icon name={icon} size={22} className="moments__icon" />
                <h3>{t(`momentsThatMatter.items.${key}.title`)}</h3>
                <p>{t(`momentsThatMatter.items.${key}.description`)}</p>

                <div className="moments__chat">
                  <p
                    className="speech moments__bubble moments__bubble--from"
                    lang="en"
                    dir="ltr"
                  >
                    {en}
                  </p>
                  <p
                    className="speech moments__bubble moments__bubble--to"
                    lang="ar"
                    dir="rtl"
                  >
                    {ar}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
