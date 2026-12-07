
import { Award, BookOpen, GraduationCap, Globe } from 'lucide-react';

function AcademicOverview() {
  const certifications = [
    {
      level: 'Grades 9–10',
      name: 'Pearson IGCSE',
      description:
        'International examination pathway for students following the relevant secondary programme.',
      icon: GraduationCap
    },
    {
      level: 'Grades 11–12',
      name: 'WASSCE',
      description:
        'West African Senior School Certificate Examination pathway for senior secondary students.',
      icon: Award
    }
  ];

  return (
    <section className="academic-overview py-5">
      <div className="container py-4">

        <div className="row g-5 align-items-center">

          {/* Curriculum information */}
          <div className="col-lg-6" data-aos="fade-right">
            <span className="section-label">
              OUR ACADEMIC FRAMEWORK
            </span>

            <h2 className="section-title mt-2">
              A Curriculum Designed for a Global Future
            </h2>

            <p className="academic-overview-text">
              At BFET Schools, our educational framework brings
              together the Nigerian National Curriculum developed
              by NERDC and international learning perspectives.
              This approach is intended to provide students with
              strong academic foundations while preparing them
              for opportunities beyond the classroom.
            </p>

            <div className="curriculum-highlight">
              <div className="curriculum-icon">
                <BookOpen size={24} aria-hidden="true" />
              </div>

              <div>
                <h3>Nigerian National Curriculum</h3>
                <p>
                  A structured foundation that supports national
                  educational standards and learning objectives.
                </p>
              </div>
            </div>

            <div className="curriculum-highlight">
              <div className="curriculum-icon">
                <Globe size={24} aria-hidden="true" />
              </div>

              <div>
                <h3>International Learning Framework</h3>
                <p>
                  International learning perspectives designed
                  to broaden students' knowledge and academic
                  opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="col-lg-6" data-aos="fade-left">
            <div className="certification-panel">

              <span className="certification-label">
                EXAMINATION PATHWAYS
              </span>

              <h3>Certifications Offered</h3>

              {certifications.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    className="certification-item"
                    key={item.name}
                  >
                    <div className="certification-icon">
                      <Icon size={24} aria-hidden="true" />
                    </div>

                    <div className="certification-content">
                      <span>{item.level}</span>
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AcademicOverview;
