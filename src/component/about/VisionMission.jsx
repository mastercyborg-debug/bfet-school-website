import { Eye, Target } from 'lucide-react';

function VisionMission() {
  return (
    <section className="vision-mission-section py-5">
      <div className="container py-4">

        <div className="text-center mb-5" data-aos="fade-up">
          <span className="section-label">OUR DIRECTION</span>
          <h2 className="section-title mt-2">
            Our Vision & Mission
          </h2>
          <p className="vision-intro">
            The principles that guide our commitment to quality education
            and character development.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-lg-6" data-aos="fade-right">
            <div className="vision-card">
              <div className="vision-icon">
                <Eye size={32} aria-hidden="true" />
              </div>

              <h3>Our Vision</h3>

              <p>
                To nurture a well-rounded child who is morally upright,
                resilient in facing life's challenges, and equipped with
                a positive mindset, critical thinking skills and
                problem-solving abilities.
              </p>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left">
            <div className="vision-card mission-card">
              <div className="vision-icon">
                <Target size={32} aria-hidden="true" />
              </div>

              <h3>Our Mission</h3>

              <p>
                To provide a nurturing environment that fosters moral
                integrity, resilience, and a positive mindset while
                equipping children with critical thinking and
                problem-solving skills to navigate life's challenges
                and contribute meaningfully to society.
              </p>
            </div>
          </div>

        </div>

        <div className="text-center motto-banner mt-5" data-aos="fade-up">
          <span>THE BFET MOTTO</span>
          <h3>Prepared for life, grounded in values.</h3>
        </div>

      </div>
    </section>
  );
}

export default VisionMission;