
import hero1 from '../../assets/images/hero/hero1.optimized.webp';
import hero2 from '../../assets/images/hero/hero2.optimized.webp';
import hero3 from '../../assets/images/hero/hero3.optimized.webp';
import { Link } from 'react-router-dom';
function HeroCarousel() {
  return (
    <div
      id="schoolCarousel"
      className="carousel carousel-fade slide "
      data-bs-ride="carousel"
      data-bs-interval="8000"
      data-bs-pause="hover"
      data-bs-wrap="true"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="hero-slide">
            <img
  src={hero1}
  alt="School environment"
  fetchPriority="high"
  loading="eager"
  decoding="async"
  width="1920"
  height="800"
/>

            <div className="hero-overlay">
              <div className="container">
                <h1>Welcome to BFET</h1>
                <p>
                  Building confident, creative and future-ready learners.
                </p>
                <Link to="/admissions" className="btn btn-primary">
                  Explore Admissions
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="hero-slide">
            <img src={hero2} alt="School learning environment" 
            loading='lazy'
            decoding='async'
            width="1920"
            height="800"
            />

            <div className="hero-overlay">
              <div className="container">
                <h1>Excellence in Education</h1>
                <p>
                  Inspiring excellence through quality education and innovation.
                </p>
                <Link to="/about" className="btn btn-primary">
                  Discover More
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="hero-slide">
            <img src={hero3} alt="School facilities" 
            loading='lazy'
            decoding='async'
            width="1920"
            height="800"
            />
            <div className="hero-overlay">
              <div className="container">
                <h1>A Complete School Experience</h1>
                <p>
                  Academics, sports, the arts and clubs that develop the whole learner.
                </p>
                <Link to="/gallery" className="btn btn-primary">
                  Explore Our Facilities
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#schoolCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#schoolCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default HeroCarousel;
