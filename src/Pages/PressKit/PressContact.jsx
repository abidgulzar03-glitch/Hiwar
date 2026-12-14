import { Button } from "../../Components/ui";
import "./PressContact.css";

export default function PressContact({ tr }) {
  const email = tr("contact.email");

  return (
    <section className="section section--night press-contact">
      <div className="container press-contact__inner">
        <div data-aos="fade-up">
          <h2>{tr("contact.title")}</h2>
          <p>{tr("contact.text")}</p>
        </div>

        <Button
          variant="light"
          icon="mail"
          href={`mailto:${email}`}
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {tr("contact.cta")}
        </Button>
      </div>
    </section>
  );
}
