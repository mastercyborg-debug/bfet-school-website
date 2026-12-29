
import { ArrowRight, Baby, Blocks, GraduationCap, School } from 'lucide-react';
import { Link } from 'react-router-dom';

function ProgrammesSection() {
  const programmes = [
    { icon: Baby, title: 'Crèche Programme', detail: 'Age Group: 6 months – 1 year 6 months' },
    { icon: Blocks, title: 'Pre-School', detail: 'Age Group: 1 year 6 months – 5 years' },
    { icon: School, title: 'Primary School', detail: 'Year 1 – 6' },
    { icon: GraduationCap, title: 'College', detail: 'Year 7 – 12 (JSS 1–3, SSS 1–3)' }
  ];

  return (
    <section id="programmes" className="container-xxl py-5">
      <div className="container">

        <div className="programme-layout row align-items-start g-5">
          <div className="col-lg-4">
            <div className="section-heading programme-heading">
              <span className="section-label" data-aos="fade-up">WHAT WE OFFER</span>
              <h2 className="mt-3 mb-4" data-aos="fade-up" data-aos-delay="100">
                Learning from Crèche to College
              </h2>
              <p data-aos="fade-up" data-aos-delay="150">
                Four stages of learning with a clear progression from early childhood
                through secondary education.
              </p>
              <Link to="/academics" className="programme-action" data-aos="fade-up" data-aos-delay="200">
                Explore Academics <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="col-lg-8">
        <div className="programme-list">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;
            return (
              <Link
                className="programme-list-item"
                to="/academics"
                data-aos="fade-up"
                data-aos-delay={index * 80}
                key={programme.title}
              >
                <span className="programme-number">0{index + 1}</span>
                <Icon className="programme-icon" size={30} strokeWidth={1.7} aria-hidden="true" />
                <span className="programme-copy">
                  <h3>{programme.title}</h3>
                  <p>{programme.detail}</p>
                </span>
                <ArrowRight className="programme-arrow" size={20} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ProgrammesSection;
