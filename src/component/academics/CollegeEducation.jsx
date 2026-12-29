
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  FlaskConical,
  Globe,
  GraduationCap,
  TrendingUp,
  UsersRound,
} from 'lucide-react';

function CollegeEducation() {
  const pathways = [
    {
      icon: FlaskConical,
      title: 'Sciences',
      subjects: [
        'Physics',
        'Chemistry',
        'Biology',
        'Further Mathematics'
      ]
    },
    {
      icon: BookOpen,
      title: 'Humanities',
      subjects: [
        'Literature',
        'History',
        'Government',
        'Christian Religious Studies'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Commercial Studies',
      subjects: [
        'Economics',
        'Accounting',
        'Commerce',
        'Business Studies'
      ]
    }
  ];

  const coreSubjects = [
    'Mathematics',
    'English Language & Literature',
    'Physics, Chemistry & Biology',
    'Social Studies & Civic Education',
    'French',
    'Computer Science',
    'Business Studies / Economics',
    'Visual Arts & Music'
  ];

  const opportunities = [
    {
      icon: UsersRound,
      title: 'Leadership Development',
      description:
        'Programmes that encourage responsibility, confidence and effective leadership.'
    },
    {
      icon: Briefcase,
      title: 'Career Fairs',
      description:
        'Opportunities to explore different professions and engage with industry representatives.'
    },
    {
      icon: GraduationCap,
      title: 'University Mentorship',
      description:
        'Guidance to help students explore university options and prepare for further education.'
    }
  ];

  return (
    <section className="college-education py-5">
      <div className="container py-4">

        {/* Introduction */}
        <div className="row g-5 align-items-center mb-5">

          <div className="col-lg-7" data-aos="fade-right">
            <span className="section-label">
              SECONDARY EDUCATION
            </span>

            <h2 className="section-title mt-2">
              College Education
            </h2>

            <span className="college-year-badge">
              Year 7 – Year 12 | JSS1 – SSS3
            </span>

            <p className="college-description">
              Our College programme provides a structured academic
              experience that prepares students for external
              examinations, higher education and future careers.
              Through academic instruction, practical learning
              and personal development, students are encouraged
              to become independent thinkers and responsible leaders.
            </p>

            <div className="college-exam-pathways">
              <div className="college-exam-item">
                <div className="college-exam-icon">
                  <Globe size={24} aria-hidden="true" />
                </div>
                <div>
                  <span>INTERNATIONAL EXAMINATION</span>
                  <h3>Pearson IGCSE</h3>
                  <p>International Examination Track for Year 10–11.</p>
                </div>
              </div>

              <div className="college-exam-item">
                <div className="college-exam-icon">
                  <Award size={24} aria-hidden="true" />
                </div>
                <div>
                  <span>WEST AFRICAN EXAMINATION</span>
                  <h3>WASSCE</h3>
                  <p>
                    West African Senior School Certificate Examination track for Year 12.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic pathways */}
          <div className="col-lg-5" data-aos="fade-left">
            <div className="college-pathway-panel">
              <span>ACADEMIC SPECIALISATION</span>
              <h3>Explore Your Pathway</h3>
              <p>
                Students develop their interests through
                different academic subject areas.
              </p>

              <div className="college-stage">
                <span>JUNIOR SECONDARY</span>
                <h4>JSS1 – JSS3</h4>
                <p>Building broad academic foundations.</p>
              </div>

              <div className="college-stage">
                <span>SENIOR SECONDARY</span>
                <h4>SSS1 – SSS3</h4>
                <p>Developing subject knowledge and examination readiness.</p>
              </div>
            </div>
          </div>

        </div>

        <div className="overview-highlight mb-5" data-aos="fade-up">
          <h3>College Core Subjects</h3>
          <div className="row g-2 mt-2">
            {coreSubjects.map((subject) => (
              <div className="col-md-6" key={subject}><p className="mb-1 text-white">• {subject}</p></div>
            ))}
          </div>
        </div>

        {/* Subject pathways */}
        <div className="college-subject-section" data-aos="fade-up">
          <div className="text-center mb-4">
            <span className="section-label">
              SUBJECT AREAS
            </span>
            <h3>Academic Subject Pathways</h3>
            <p>
              Different subject areas support students in
              developing knowledge and preparing for their
              future academic interests.
            </p>
          </div>

          <div className="row g-4">
            {pathways.map((pathway, index) => {
              const Icon = pathway.icon;
              return (
                <div
                  className="col-md-4"
                  key={pathway.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="college-subject-card">
                    <div className="college-subject-icon">
                      <Icon size={28} aria-hidden="true" />
                    </div>

                    <h4>{pathway.title}</h4>

                    <ul>
                      {pathway.subjects.map((subject) => (
                        <li key={subject}>
                          <Check size={16} aria-hidden="true" />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Beyond academics */}
        <div className="college-opportunities mt-5" data-aos="fade-up">
          <div className="text-center mb-4">
            <span className="section-label">
              PREPARING FOR THE FUTURE
            </span>
            <h3>Beyond Academics</h3>
            <p>
              We encourage students to develop the skills,
              confidence and awareness needed beyond school.
            </p>
          </div>

          <div className="row g-4">
            {opportunities.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  className="col-md-4"
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="college-opportunity-card">
                    <Icon size={32} aria-hidden="true" />
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default CollegeEducation;
