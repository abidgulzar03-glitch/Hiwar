import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./WhyEarbuds.css";

export default function WhyEarbuds({ lang = "en" }) {
  const { t: translate } = useTranslation();
  const t = translate("whyEarbuds", { lng: lang, returnObjects: true });
  const isAr = lang === "ar";

  return (
    <section className="why-earbuds" lang={lang} dir={isAr ? "rtl" : "ltr"}>
      <div className="container">
        <h2 className="why-earbuds__title" data-aos="fade-up">
          {t.title[0]}
          <br />
          {t.title[1]}
        </h2>

        <div
          className="why-earbuds__scroll"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <table className="why-earbuds__table">
            <thead>
              <tr>
                <td />
                <th scope="col">{t.columns.phone}</th>
                <th scope="col" className="why-earbuds__hiwar">
                  {t.columns.hiwar}
                </th>
              </tr>
            </thead>

            <tbody>
              {t.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>

                  <td>
                    {row.phone ? (
                      <span className="why-earbuds__text">{row.phone}</span>
                    ) : (
                      <span className="why-earbuds__mark why-earbuds__mark--no">
                        <Icon name="x" size={11} />
                      </span>
                    )}
                  </td>

                  <td className="why-earbuds__hiwar">
                    <span className="why-earbuds__mark why-earbuds__mark--yes">
                      <Icon name="check" size={11} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
