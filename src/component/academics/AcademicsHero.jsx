
import hero2 from '../../assets/images/hero/hero2.optimized.webp';

function AcademicsHero() {
  return (
    <section
      className="academics-hero"
      style={{ backgroundImage: `url(${hero2})` }}
    >
      <div className="academics-hero-overlay">
        <div className="container text-center">

          <span className="academics-hero-label">
            LEARNING WITH PURPOSE
          </span>

          <h1 data-aos="fade-up">
            Academics at BFET Schools
          </h1>

          <p data-aos="fade-up" data-aos-delay="150">
            Building knowledge, developing skills and preparing
            learners for a successful future.
          </p>

        </div>
      </div>
    </section>
  );
}

export default AcademicsHero;
