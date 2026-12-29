
import { Award, School, ShieldCheck } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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

        <div className="feature-layout row align-items-start g-5">
          <div className="col-lg-4">
            <div className="section-heading feature-heading">
              <span className="section-label" data-aos="fade-up">WHY CHOOSE BFET</span>
              <h2 className="mt-3 mb-4" data-aos="fade-up" data-aos-delay="100">
                Quality education with purpose
              </h2>
              <p data-aos="fade-up" data-aos-delay="150">
                An educational experience that builds knowledge, character and confidence.
              </p>
              <Link to="/about" className="feature-action" data-aos="fade-up" data-aos-delay="200">
                Our approach <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="col-lg-8">
        <div className="feature-list">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                className="feature-list-item"
                key={feature.title}
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <Icon className="feature-list-icon" size={28} aria-hidden="true" />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            );
          })}
        </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
