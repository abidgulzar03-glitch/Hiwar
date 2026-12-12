import { Card, Chip, Icon } from "../../Components/ui";
import "./PrivacySection.css";

const EMAIL = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

const renderText = (text) =>
  text.split(EMAIL).map((part, i) =>
    i % 2 ? (
      <a key={i} className="link" href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );

export default function PrivacySection({ section, index }) {
  const { id, heading, body } = section;

  const paragraphs = body.map((p, i) => (
    <p
      key={p}
      className="privacy-section__text"
      data-aos="fade-up"
      data-aos-delay={100 + i * 80}
    >
      {renderText(p)}
    </p>
  ));

  return (
    <section id={id} className="privacy-section" aria-labelledby={`${id}-h`}>
      <div data-aos="fade-up">
        <Chip variant="green" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </Chip>
        <h2 id={`${id}-h`} className="privacy-section__title">
          {heading}
        </h2>
      </div>
      {id === "contact" ? (
        <Card className="privacy-section__card">
          <Icon name="mail" size={20} />
          {paragraphs}
        </Card>
      ) : (
        paragraphs
      )}
    </section>
  );
}
