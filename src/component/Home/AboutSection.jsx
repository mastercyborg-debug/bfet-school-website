
import bfetlogo from "../../assets/bfetlogo.optimized.png";
import { Link } from "react-router-dom";
import { ArrowRight } from 'lucide-react';

function AboutSection() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* School Image */}
          <div
            className="col-lg-6"
            data-aos="fade-right"
            data-aos-duration="900"
          >
            <div className="about-image-wrapper">
              <img
                src={bfetlogo}
                alt="BFET Schools logo"
                className="about-image img-fluid"
              />

              <div
                className="about-experience"
                data-aos="zoom-in"
                data-aos-delay="300"
              >
                <h2>Since</h2>
                <h3>2010</h3>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div
            className="col-lg-6"
            data-aos="fade-left"
            data-aos-duration="900"
          >
            <div className="about-content">

              <span
                className="about-label"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                ABOUT BFET SCHOOLS
              </span>

              <h2
                className="about-heading mt-3 mb-4"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Welcome to <span>BFET Schools</span>
              </h2>

              <p data-aos="fade-up" data-aos-delay="300">
                Since 2010, BFET Schools has been committed to providing
                holistic education that combines strong Nigerian values
                with a global perspective.
              </p>

              <p data-aos="fade-up" data-aos-delay="400">
                Our structured yet nurturing learning environment helps
                every child discover and develop their unique potential.
                With a teacher-to-student ratio of 1:12, personalised
                mentoring and a vibrant co-curricular programme, we
                support learners in becoming confident, compassionate
                and responsible individuals.
              </p>

              {/* School Highlights */}
              <div className="row g-3 about-highlights mt-3">

                <div
                  className="col-6"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="about-highlight">
                    <h3>1:12</h3>
                    <p>Teacher-Student Ratio</p>
                  </div>
                </div>

                <div
                  className="col-6"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <div className="about-highlight">
                    <h3>2010</h3>
                    <p>Established</p>
                  </div>
                </div>

              </div>

              <div data-aos="fade-up" data-aos-delay="700">
                <Link to="/about" className="btn about-btn mt-4">
                  Discover Our School
                  <ArrowRight className="ms-2" size={16} aria-hidden="true" />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
