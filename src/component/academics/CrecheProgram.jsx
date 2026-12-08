
import { Baby, Check, Clock3, Heart, HeartHandshake, MessageCircle } from 'lucide-react';

function CrecheProgram() {
  const activities = [
    'Sensory play activities',
    'Music exploration and rhythm games',
    'Safe socialisation with peers',
    'Storytelling and visual stimulation'
  ];

  return (
    <section className="creche-program py-5">
      <div className="container py-4">

        <div className="row g-5 align-items-center">

          {/* Image placeholder */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="creche-image">
              <div className="creche-image-content">
                <Baby size={40} aria-hidden="true" />
                <span>The Nest</span>
                <p>A nurturing beginning</p>
              </div>
              <span className="creche-age-badge">
                6 months – 18 months
              </span>
            </div>
          </div>

          {/* Programme information */}
          <div className="col-lg-6" data-aos="fade-left">
            <span className="section-label">
              EARLY CHILDHOOD EDUCATION
            </span>

            <h2 className="section-title mt-2">
              The Nest
            </h2>

            <p className="creche-description">
              A warm, nurturing environment designed for our
              youngest learners. Our early childhood programme
              focuses on individual attention, gentle exploration
              and creating a safe, supportive space for every child.
            </p>

            <div className="creche-philosophy">
              <Heart size={24} aria-hidden="true" />
              <div>
                <h3>Our Philosophy</h3>
                <p>
                  Montessori-inspired materials and methods
                  encourage early exploration, curiosity and
                  developmental growth.
                </p>
              </div>
            </div>

            <h3 className="creche-subheading">
              Activities and Experiences
            </h3>

            <ul className="creche-activities">
              {activities.map((activity) => (
                <li key={activity}>
                  <Check size={16} aria-hidden="true" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>

          </div>
        </div>

        {/* Care information */}
        <div className="row g-4 mt-4">
          <div className="col-md-4" data-aos="fade-up">
            <div className="creche-info-card">
              <Clock3 size={28} aria-hidden="true" />
              <h3>Operating Hours</h3>
              <p>6:30 AM – 6:30 PM</p>
            </div>
          </div>

          <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
            <div className="creche-info-card">
              <MessageCircle size={28} aria-hidden="true" />
              <h3>Parent Communication</h3>
              <p>Daily developmental reports shared with parents.</p>
            </div>
          </div>

          <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
            <div className="creche-info-card">
              <HeartHandshake size={28} aria-hidden="true" />
              <h3>Individual Attention</h3>
              <p>A caring environment focused on each child's needs.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default CrecheProgram;
