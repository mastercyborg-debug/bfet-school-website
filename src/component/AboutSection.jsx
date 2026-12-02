import ethan from '../assets/images/staff/ethan.jpg';
import leroy from '../assets/images/staff/leroy.jpg';
import ludvig from '../assets/images/staff/ludvig.jpg';
import payton from '../assets/images/staff/payton.jpg';
import bfetlogo from "../assets/bfetlogo.png";

import { Link } from 'react-router-dom';



function AboutSection() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* School Image */}
          <div className="col-lg-6">
            <div className="about-image-wrapper">
              <img
                src={bfetlogo}
                alt="Students learning at BFET Schools"
                className="about-image img-fluid"
              />
              <div className="about-experience">
                <h2>Since</h2>
                <h3>2010</h3>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="col-lg-6">
            <div className="about-content">

              <span className="about-label">
                ABOUT BFET SCHOOLS
              </span>

              <h2 className="about-heading mt-3 mb-4">
                Welcome to <span>BFET Schools</span>
              </h2>

              <p>
                Since 2010, BFET Schools has been committed to providing
                holistic education that combines strong Nigerian values
                with a global perspective.
              </p>

              <p>
                Our structured yet nurturing learning environment helps
                every child discover and develop their unique potential.
                With a teacher-to-student ratio of 1:12, personalised
                mentoring and a vibrant co-curricular programme, we
                support learners in becoming confident, compassionate
                and responsible individuals.
              </p>

              {/* School Highlights */}
              <div className="row g-3 about-highlights mt-3">

                <div className="col-6">
                  <div className="about-highlight">
                    <h3>1:12</h3>
                    <p>Teacher-Student Ratio</p>
                  </div>
                </div>

                <div className="col-6">
                  <div className="about-highlight">
                    <h3>2010</h3>
                    <p>Established</p>
                  </div>
                </div>

              </div>

              <Link to="/about" className="btn about-btn mt-4">
                Discover Our School
                <i className="fa-solid fa-arrow-right ms-2"></i>
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;

/*function AboutSection() {
  return (
    <section id="about" className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <h1 className="mb-4">
              Learn More About Our Work And Our Cultural Activities
            </h1>

            <p>
              Dear Students and Parents,
              Welcome to BFET College! We are delighted to have you join our school community.
              This handbook outlines our expectations, standards, and policies to ensure a safe,
              respectful, and productive learning environment.
            </p>

            <p className="mb-4">
              We are committed to the holistic development of every student and look forward
              to a successful academic year together. Warm regards,
            </p>

            <div className="row g-4 align-items-center">
              <div className="col-sm-6">
                <a
                  className="btn btn-primary rounded-pill py-3 px-5"
                  href="#about"
                >
                  Read More
                </a>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <img
                    className="rounded-circle flex-shrink-0"
                    src={ethan}
                    alt="School representative"
                    style={{ width: '45px', height: '45px', objectFit: 'cover' }}
                  />
                  <div className="ms-3">
                    <h6 className="text-primary mb-1">Chairman</h6>
                    <small>Engr. Adebola Lawrence Osatuyi</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 about-img">
            <div className="row">
              <div className="col-12 text-center">
                <img
                  className="img-fluid w-75 rounded-circle bg-light p-3"
                  src={leroy}
                  alt="BFET Schools"
                />
              </div>

              <div className="col-6 text-start" style={{ marginTop: '-150px' }}>
                <img
                  className="img-fluid w-100 rounded-circle bg-light p-3"
                  src={ludvig}
                  alt="School activities"
                />
              </div>

              <div className="col-6 text-end" style={{ marginTop: '-150px' }}>
                <img
                  className="img-fluid w-100 rounded-circle bg-light p-3"
                  src={payton}
                  alt="School learning environment"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
*/
