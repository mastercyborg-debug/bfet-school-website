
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
                <h2>Programme</h2>
                <h3>Crèche–College</h3>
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
                BFET Schools provides education from Crèche through College,
                combining strong Nigerian values with structured academic
                learning and personal development.
              </p>

              <p data-aos="fade-up" data-aos-delay="400">
                Our learning environment supports children through every stage,
                with primary and secondary pathways, character education,
                enrichment programmes and co-curricular activities.
              </p>

              {/* School Highlights */}
              <div className="row g-3 about-highlights mt-3">

                <div
                  className="col-6"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="about-highlight">
                    <h3>Crèche–College</h3>
                    <p>Complete Learning Pathway</p>
                  </div>
                </div>

                <div
                  className="col-6"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <div className="about-highlight">
                    <h3>IGCSE & WASSCE</h3>
                    <p>Examination Pathways</p>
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
