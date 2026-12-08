
import { Award, School, ShieldCheck } from 'lucide-react';
import { ChalkboardTeacher } from '@phosphor-icons/react';

function WhyChooseUs() {
  const features = [
    {
      icon: ChalkboardTeacher,
      title: 'Qualified Teachers',
      description:
        'Our dedicated teachers provide personalised guidance and support, helping learners build confidence and reach their potential.'
    },
    {
      icon: School,
      title: 'Modern Learning Facilities',
      description:
        'Our learning facilities encourage practical exploration, creativity and discovery through engaging educational experiences.'
    },
    {
      icon: ShieldCheck,
      title: 'Safe Learning Environment',
      description:
        'We promote a supportive and welcoming atmosphere where learners feel secure, respected and ready to learn.'
    },
    {
      icon: Award,
      title: 'Academic Excellence',
      description:
        'We encourage strong academic foundations, critical thinking and the development of skills that prepare learners for the future.'
    }
  ];

  return (
    <section id="features" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">

          <span
            className="section-label"
            data-aos="fade-up"
          >
            WHY CHOOSE BFET
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Building Bright Futures Through Quality Education
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="250"
          >
            At BFET Schools, we create an educational experience that
            inspires curiosity, builds character and develops lifelong skills.
          </p>

        </div>

        {/* Features Grid */}
        <div className="row g-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                className="col-md-6"
                key={feature.title}
                data-aos="fade-up"
                data-aos-delay={index * 150}
                data-aos-duration="800"
              >
                <div className="feature-card d-flex align-items-start p-4 h-100">
                  <div
                    className="feature-icon flex-shrink-0 me-4"
                    data-aos="zoom-in"
                    data-aos-delay={index * 150 + 200}
                  >
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <div>
                    <h5 className="mb-2">{feature.title}</h5>
                    <p className="mb-0">{feature.description}</p>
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

export default WhyChooseUs;
