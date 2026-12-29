import hero1 from '../assets/images/hero/hero1.optimized.webp';
import hero2 from '../assets/images/hero/hero2.optimized.webp';
import hero3 from '../assets/images/hero/hero3.optimized.webp';
import hero4 from '../assets/images/hero/hero4.optimized.webp';
import hero5 from '../assets/images/hero/hero5.optimized.webp';
import carimg1 from '../assets/images/staff/carimg1.optimized.webp';

const galleryImages = [
  { src: hero1, alt: 'BFET Schools learning environment' },
  { src: hero2, alt: 'Students in the classroom' },
  { src: hero3, alt: 'School facilities' },
  { src: hero4, alt: 'School activities' },
  { src: hero5, alt: 'BFET Schools campus' },
  { src: carimg1, alt: 'Members of the BFET Schools community' },
];

function Gallery() {
  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: "url('/images/hero1.webp')" }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">LIFE AT BFET</span>
            <h1>School Gallery</h1>
            <p>A glimpse into learning, growth and school life.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          {galleryImages.map((image) => (
            <div className="col-lg-4 col-md-6" key={image.src}>
              <figure className="mb-0 overflow-hidden border rounded" data-aos="fade-up">
                <img src={image.src} alt={image.alt} className="img-fluid w-100 object-fit-cover" style={{ height: '280px' }} loading="lazy" />
              </figure>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Gallery;
