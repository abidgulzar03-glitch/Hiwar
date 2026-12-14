import { Button, Card, Icon, Mark } from "../../Components/ui";
import "./PressAssets.css";

const ICONS = [null, "smartphone", "headphones"];

export default function PressAssets({ tr }) {
  const items = tr("assets.items", { returnObjects: true });
  const list = Array.isArray(items) ? items : [];

  return (
    <section className="section section--mist">
      <div className="container">
        <h2 className="press-title" data-aos="fade-up">
          {tr("assets.title")}
        </h2>
        <p className="press-sub" data-aos="fade-up" data-aos-delay="100">
          {tr("assets.subtitle")}
        </p>

        <ul className="press-assets">
          {list.map(({ title, desc }, i) => (
            <li key={title} data-aos="fade-up" data-aos-delay={i * 100}>
              <Card className="press-asset">
                <span className="press-asset__icon">
                  {ICONS[i] ? (
                    <Icon name={ICONS[i]} size={20} />
                  ) : (
                    <Mark size={22} />
                  )}
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Card>
            </li>
          ))}
        </ul>

        <div className="press-assets__cta" data-aos="fade-up">
          <Button href="/hiwar-press-kit.zip" icon="download" download>
            {tr("assets.cta")}
          </Button>
        </div>
      </div>
    </section>
  );
}
