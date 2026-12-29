
import heroImage from '../../assets/images/hero/hero1.optimized.webp';

function AboutHero() {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="about-hero-overlay">
        <div className="container text-center">
          <span className="about-hero-label">
            GET TO KNOW US
          </span>

          <h1 data-aos="fade-up">
            About BFET Schools
          </h1>

          <p data-aos="fade-up" data-aos-delay="150">
            Prepared for life, grounded in values.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
