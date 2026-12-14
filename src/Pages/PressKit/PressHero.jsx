import { Button, Chip } from "../../Components/ui";
import "./PressHero.css";

export default function PressHero({ tr }) {
  return (
    <section className="section press-hero">
      <div className="container press-hero__inner">
        <Chip className="press-hero__chip" data-aos="fade-up">
          {tr("hero.eyebrow")}
        </Chip>
        <h1 data-aos="fade-up" data-aos-delay="100">
          {tr("hero.title")}
        </h1>
        <p className="press-hero__lead" data-aos="fade-up" data-aos-delay="200">
          {tr("hero.subtitle")}
        </p>
        <Button
          href="/hiwar-press-kit.zip"
          icon="download"
          download
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {tr("hero.cta")}
        </Button>
      </div>
    </section>
  );
}
