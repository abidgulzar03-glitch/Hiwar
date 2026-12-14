import { Card } from "../../Components/ui";
import "./PressAbout.css";

export default function PressAbout({ tr }) {
  return (
    <section className="section">
      <div className="container press-about">
        <h2 className="press-title" data-aos="fade-up">
          {tr("about.title")}
        </h2>

        <div className="press-about__body">
          <Card data-aos="fade-up" data-aos-delay="100">
            <h3>{tr("about.shortLabel")}</h3>
            <p>{tr("about.short")}</p>
          </Card>

          <Card data-aos="fade-up" data-aos-delay="200">
            <h3>{tr("about.longLabel")}</h3>
            <p>{tr("about.long")}</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
