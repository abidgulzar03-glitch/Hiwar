import { useTranslation } from "react-i18next";
import { Icon } from "../../Components/ui";
import "./ComparePlans.css";

const COLUMNS = ["free", "pro", "business"];

const GROUPS = [
  {
    id: "conversation",
    rows: [
      { id: "time", values: ["min30", "unlimited", "unlimited"] },
      { id: "languages", values: [10, 45, 45] },
      { id: "dialects", values: ["lebaneseStandard", 12, 12] },
      { id: "modes", values: [false, true, true] },
    ],
  },
  {
    id: "offline",
    rows: [
      { id: "offlinePacks", values: [false, true, true] },
      { id: "transcripts", values: ["hours24", "unlimited", "unlimited"] },
      { id: "pdf", values: [false, true, true] },
    ],
  },
  {
    id: "teams",
    rows: [
      { id: "frontDesk", values: [false, false, true] },
      { id: "glossary", values: [false, "personal", "sharedByTeam"] },
      { id: "admin", values: [false, false, true] },
      { id: "support", values: ["helpCenter", "email", "priority"] },
    ],
  },
];

function Cell({ value, column }) {
  const { t } = useTranslation();
  const cls = `compare__cell${column === "pro" ? " compare__cell--pro" : ""}`;

  if (typeof value === "boolean") {
    return (
      <td className={cls}>
        <span
          className={`compare__mark ${value ? "compare__mark--yes" : "compare__mark--no"}`}
          aria-hidden="true"
        >
          <Icon name={value ? "check" : "minus"} size={10} />
        </span>
        <span className="compare__sr">
          {t(value ? "comparePlans.included" : "comparePlans.notIncluded")}
        </span>
      </td>
    );
  }

  return (
    <td className={cls}>
      {typeof value === "number" ? value : t(`comparePlans.values.${value}`)}
    </td>
  );
}

export default function ComparePlans({ className = "" }) {
  const { t } = useTranslation();

  return (
    <section className={`section compare ${className}`.trim()} id="compare">
      <div className="container">
        <h2
          className="section__title compare__title"
          id="compare-title"
          data-aos="fade-up"
        >
          {t("comparePlans.title")}
        </h2>

        <div
          className="compare__scroll"
          data-aos="fade-up"
          data-aos-delay="100"
          role="region"
          aria-labelledby="compare-title"
          tabIndex={0}
        >
          <table className="compare__table">
            <thead>
              <tr>
                <th scope="col" className="compare__feature">
                  <span className="compare__sr">
                    {t("comparePlans.feature")}
                  </span>
                </th>
                {COLUMNS.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className={`compare__plan${col === "pro" ? " compare__plan--pro" : ""}`}
                  >
                    {t(`comparePlans.columns.${col}`)}
                  </th>
                ))}
              </tr>
            </thead>

            {GROUPS.map((group) => (
              <tbody key={group.id}>
                <tr className="compare__group">
                  <th scope="colgroup" colSpan={COLUMNS.length + 1}>
                    {t(`comparePlans.groups.${group.id}`)}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.id}>
                    <th scope="row" className="compare__label">
                      {t(`comparePlans.rows.${row.id}`)}
                    </th>
                    {row.values.map((value, i) => (
                      <Cell
                        key={COLUMNS[i]}
                        value={value}
                        column={COLUMNS[i]}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
