import hero1 from '../assets/images/hero/hero1.optimized.webp';
import hero2 from '../assets/images/hero/hero2.optimized.webp';
import hero3 from '../assets/images/hero/hero3.optimized.webp';
import hero4 from '../assets/images/hero/hero4.optimized.webp';
import hero5 from '../assets/images/hero/hero5.optimized.webp';
import carimg1 from '../assets/images/staff/carimg1.optimized.webp';
import heroImage from '../assets/images/hero/hero1.optimized.webp';

const galleryImages = [
  { src: hero1, alt: 'BFET Schools learning environment' },
  { src: hero2, alt: 'Students in the classroom' },
  { src: hero3, alt: 'School facilities' },
  { src: hero4, alt: 'School activities' },
  { src: hero5, alt: 'BFET Schools campus' },
  { src: carimg1, alt: 'Members of the BFET Schools community' },
];

const lifeAtBfet = {
  sports: ['Football', 'Basketball', 'Athletics (track & field)', 'Table Tennis', 'Volleyball'],
  clubs: ['Debate Club', 'Literary Club', 'Press Club', 'Coding Club', 'Chess Club'],
  arts: ['Choir', 'Dance troupe', 'Drama club', 'Visual Arts'],
  global: ['Exchange programs with partner schools in the UK and Canada', 'International competitions and conferences', 'Cultural exchange visits'],
};

function Gallery() {
  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">LIFE AT BFET</span>
            <h1>School Gallery</h1>
            <p>A glimpse into learning, growth and school life.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4 mb-5">
          {galleryImages.map((image) => (
            <div className="col-lg-4 col-md-6" key={image.src}>
              <figure className="mb-0 overflow-hidden border rounded" data-aos="fade-up">
                <img src={image.src} alt={image.alt} className="img-fluid w-100 object-fit-cover" style={{ height: '280px' }} loading="lazy" />
              </figure>
            </div>
          ))}
        </div>

        <div className="row g-4">
          <div className="col-lg-3 col-md-6"><article className="service-item p-4 h-100"><h2 className="h5">Sports Programs</h2><ul className="mb-0 ps-3">{lifeAtBfet.sports.map((item) => <li key={item}>{item}</li>)}</ul></article></div>
          <div className="col-lg-3 col-md-6"><article className="service-item p-4 h-100"><h2 className="h5">Clubs & Societies</h2><ul className="mb-0 ps-3">{lifeAtBfet.clubs.map((item) => <li key={item}>{item}</li>)}</ul></article></div>
          <div className="col-lg-3 col-md-6"><article className="service-item p-4 h-100"><h2 className="h5">Arts & Culture</h2><ul className="mb-0 ps-3">{lifeAtBfet.arts.map((item) => <li key={item}>{item}</li>)}</ul></article></div>
          <div className="col-lg-3 col-md-6"><article className="service-item p-4 h-100"><h2 className="h5">Global Opportunities</h2><p className="text-muted small mb-2">In view</p><ul className="mb-0 ps-3">{lifeAtBfet.global.map((item) => <li key={item}>{item}</li>)}</ul></article></div>
        </div>
      </section>
    </main>
  );
}

export default Gallery;
