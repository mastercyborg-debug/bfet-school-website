
import { Baby, Blocks, GraduationCap, School } from 'lucide-react';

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

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">

          <span
            className="section-label"
            data-aos="fade-up"
          >
            WHAT WE OFFER
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Discover Our Learning Programmes
          </h2>

          <p
            className="mx-auto"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            Explore our educational programmes, thoughtfully designed
            to nurture academic excellence, creativity and personal
            development at every stage of learning.
          </p>
        </div>

        {/* Programme Cards */}
        <div className="row g-4">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;
            return (
              <div
                className="col-lg-3 col-sm-6"
                data-aos="fade-up"
                data-aos-delay={index * 150}
                data-aos-duration="800"
                key={programme.title}
              >
                <div className="service-item text-center pt-3">
                  <div className="p-4">
                    <Icon
                      className="text-primary mb-4"
                      size={48}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                    <h5 className="mb-3">
                      {programme.title}
                    </h5>

                    <p>{programme.detail}</p>

                    <span className="text-primary fw-bold">
                      Learn More →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ProgrammesSection;
