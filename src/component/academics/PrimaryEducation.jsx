
import { BookOpen, Brain, Code2, UsersRound } from 'lucide-react';

function PrimaryEducation() {
  const subjects = [
    'Mathematics',
    'English Studies',
    'Science',
    'Social Studies',
    'Civic Education',
    'French',
    'ICT',
    'Diction'
  ];

  const programmes = [
    {
      icon: Brain,
      title: 'Chess Club',
      description: 'Encouraging strategic thinking, concentration and decision-making.'
    },
    {
      icon: BookOpen,
      title: 'Reading Champions',
      description: 'Developing reading confidence, comprehension and a love of books.'
    },
    {
      icon: Code2,
      title: 'Coding Saturdays',
      description: 'Introducing learners to technology, logical thinking and coding concepts.'
    }
  ];

  const values = [
    'Integrity',
    'Empathy',
    'Responsibility',
    'Resilience',
    'Respect'
  ];

  return (
    <section className="primary-education py-5">
      <div className="container py-4">

        {/* Introduction */}
        <div className="row g-5 align-items-center mb-5">

          <div className="col-lg-6" data-aos="fade-right">
            <span className="section-label">
              BUILDING STRONG FOUNDATIONS
            </span>

            <h2 className="section-title mt-2">
              Primary Education
            </h2>

            <span className="primary-year-badge">
              Year 1 – Year 6
            </span>

            <p className="primary-description">
              Our Primary School programme provides a well-rounded
              educational foundation that combines academic learning,
              arts, sports and character development. We encourage
              children to become confident learners, independent
              thinkers and responsible members of their community.
            </p>

            <div className="primary-class-info">
              <UsersRound size={22} aria-hidden="true" />
              <div>
                <h3>Class Size</h3>
                <p>
                  A maximum of 25 students per class, as stated
                  in the school's programme information.
                </p>
              </div>
            </div>
          </div>

          {/* Core subjects */}
          <div className="col-lg-6" data-aos="fade-left">
            <div className="primary-subject-panel">
              <span>ACADEMIC CURRICULUM</span>
              <h3>Core Subjects</h3>

              <div className="primary-subject-list">
                {subjects.map((subject, index) => (
                  <div className="primary-subject" key={subject}>
                    <span>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p>{subject}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Enrichment programmes */}
        <div className="primary-enrichment" data-aos="fade-up">
          <div className="text-center mb-4">
            <span className="section-label">
              LEARNING BEYOND THE CLASSROOM
            </span>
            <h3>Special Enrichment Programmes</h3>
            <p>
              We provide opportunities for pupils to discover
              interests, develop skills and explore new ideas.
            </p>
          </div>

          <div className="row g-4">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;
              return (
                <div
                  className="col-md-4"
                  key={programme.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="primary-programme-card">
                    <Icon size={32} aria-hidden="true" />
                    <h4>{programme.title}</h4>
                    <p>{programme.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Character education */}
        <div className="primary-character mt-5" data-aos="fade-up">
          <div>
            <span>CHARACTER EDUCATION</span>
            <h3>Developing Character Alongside Knowledge</h3>
            <p>
              Weekly assemblies focus on important virtues that
              guide pupils in their behaviour, relationships
              and everyday decisions.
            </p>
          </div>

          <div className="primary-values">
            {values.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default PrimaryEducation;
