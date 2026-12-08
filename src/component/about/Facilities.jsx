import { Bot, Bus, Check, Palette } from 'lucide-react';
import {
  Books,
  ChalkboardTeacher,
  FirstAidKit,
  SwimmingPool,
  Volleyball,
} from '@phosphor-icons/react';

function Facilities() {
  const facilities = [
    {
      number: '01',
      title: 'Smart Classrooms',
      description:
        'Technology-supported classrooms equipped with interactive whiteboards to create engaging learning experiences.',
      color: 'facility-green',
      icon: ChalkboardTeacher
    },
    {
      number: '02',
      title: 'Digital Library',
      description:
        'A resource-rich learning environment that encourages independent research, reading and discovery.',
      color: 'facility-blue',
      icon: Books
    },
    {
      number: '03',
      title: 'Science & Robotics Laboratories',
      description:
        'Practical learning spaces where students explore scientific concepts, technology and innovation.',
      color: 'facility-gold',
      icon: Bot
    },
    {
      number: '04',
      title: 'Swimming Pool',
      description:
        'A dedicated space for swimming activities, physical development and recreational learning.',
      color: 'facility-red',
      icon: SwimmingPool
    },
    {
      number: '05',
      title: 'Music & Art Studios',
      description:
        'Creative spaces where students develop artistic skills, express ideas and explore their talents.',
      color: 'facility-blue',
      icon: Palette
    },
    {
      number: '06',
      title: 'Indoor Sports Arena',
      description:
        'An environment that supports physical education, teamwork and sporting activities.',
      color: 'facility-green',
      icon: Volleyball
    },
    {
      number: '07',
      title: 'Medical Bay',
      description:
        'A dedicated health support facility with an on-site nurse for student wellbeing.',
      color: 'facility-red',
      icon: FirstAidKit
    },
    {
      number: '08',
      title: 'School Transport',
      description:
        'A school transport system designed to support students travelling to and from school.',
      color: 'facility-gold',
      icon: Bus
    }
  ];

  const safetyMeasures = [
    'CCTV coverage across campuses',
    'Trained security personnel at school entrances',
    'Counselling and student welfare support',
    'Anti-bullying policies and reporting procedures',
    'Regular safety drills and emergency preparedness'
  ];

  return (
    <section className="facilities-section py-5">
      <div className="container py-4">

        <div className="text-center mb-5" data-aos="fade-up">
          <span className="section-label">OUR LEARNING ENVIRONMENT</span>

          <h2 className="section-title mt-2">
            Facilities That Inspire Learning
          </h2>

          <p className="facilities-intro">
            We provide learning spaces and facilities that support
            academic development, creativity, physical growth and
            student wellbeing.
          </p>
        </div>

        <div className="row g-4">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                className="col-md-6 col-lg-4"
                key={facility.number}
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                <div className="facility-showcase">

                  <div className={`facility-image ${facility.color}`}>
                    <span className="facility-number">
                      {facility.number}
                    </span>

                    <Icon size={48} aria-hidden="true" />
                  </div>

                  <div className="facility-details">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        <div className="safety-section mt-5" data-aos="fade-up">
          <div className="row g-4 align-items-center">

            <div className="col-lg-5">
              <span className="section-label">CARE & PROTECTION</span>

              <h3>Student Safety Comes First</h3>

              <p>
                A supportive school environment requires more than
                classrooms and equipment. We place importance on
                safeguarding, student welfare and preparedness.
              </p>
            </div>

            <div className="col-lg-7">
              <ul className="safety-list">
                {safetyMeasures.map((measure) => (
                  <li key={measure}>
                    <Check size={18} aria-hidden="true" />
                    <span>{measure}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Facilities;