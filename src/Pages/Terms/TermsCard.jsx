import { Link } from "react-router-dom";
import { Card, Chip } from "../../Components/ui";
import "./TermsCard.css";

const EMAIL = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;
const CONTACT_PATH = "/contact"; // change to your real route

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

export default function TermsCard({ section, index }) {
  const { id, heading, body } = section;
  const isContact = id === "contact";

  return (
    <Card
      id={id}
      role="region"
      className={`terms-card${isContact ? " terms-card--wide terms-card--link" : ""}`}
      aria-labelledby={`${id}-h`}
      data-aos="fade-up"
      data-aos-delay={(index % 2) * 100}
    >
      <Chip variant="green" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </Chip>
      <h2 id={`${id}-h`} className="terms-card__title">
        {isContact ? (
          <Link to={CONTACT_PATH} className="terms-card__link--stretch">
            {heading}
          </Link>
        ) : (
          heading
        )}
      </h2>
      {body.map((p) => (
        <p key={p} className="terms-card__text">
          {renderText(p)}
        </p>
      ))}
    </Card>
  );
}
