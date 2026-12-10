import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./SmallThings.css";

const ICONS = [
  "book",
  "tag",
  "textSize",
  "moon",
  "sliders",
  "hand",
  "share",
  "users",
];

export default function SmallThings({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("smallThings", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="small-things" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="container">
        <h2 className="small-things__title" data-aos="fade-up">
          {t.title}
        </h2>

        <ul className="small-things__grid">
          {t.items.map((item, i) => (
            <li
              key={ICONS[i]}
              className="small-things__item"
              data-aos="fade-up"
            >
              <Icon name={ICONS[i]} size={22} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
