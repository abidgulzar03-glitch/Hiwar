import { Card } from "../../Components/ui";
import "./PressFacts.css";

export default function PressFacts({ tr }) {
  const items = tr("facts.items", { returnObjects: true });
  const list = Array.isArray(items) ? items : [];

  return (
    <section className="section section--mist">
      <div className="container">
        <h2 className="press-title" data-aos="fade-up">
          {tr("facts.title")}
        </h2>
        <dl className="press-facts">
          {list.map(({ label, value }, i) => (
            <Card
              key={label}
              className="press-facts__item"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  );
}
