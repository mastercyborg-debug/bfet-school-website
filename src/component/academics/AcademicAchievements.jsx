
import { Award, BookOpen, GraduationCap } from 'lucide-react';

function AcademicAchievements() {
  const achievements = [
    {
      icon: Award,
      title: 'Lagos State Placement Test',
      description:
        'BFET reports a 100% pass rate in the Lagos State Placement Test. The examination year and student cohort should be confirmed before publication.',
      status: 'Reported result',
    },
    {
      icon: GraduationCap,
      title: 'Examination Preparation',
      description:
        'Our academic programmes prepare learners for important external examinations through structured teaching, subject development and academic guidance.',
      status: 'Academic support',
    },
    {
      icon: BookOpen,
      title: 'A Culture of Continuous Learning',
      description:
        'We encourage learners to develop strong study habits, intellectual curiosity and the confidence to pursue academic growth.',
      status: 'Our commitment',
    },
  ];

  return (
    <section className="academic-achievements section-padding">
      <div className="container">
        <div className="academic-achievements-heading text-center">
          <span className="section-label">OUR PROGRESS</span>
          <h2>Academic Achievements</h2>
          <p>
            We remain committed to academic excellence, meaningful
            progress and preparing every learner for future success.
          </p>
        </div>

        <div className="row g-4">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div className="col-lg-4 col-md-6" key={index}>
                <div
                  className="achievement-card h-100"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="achievement-icon">
                    <Icon size={32} aria-hidden="true" />
                  </div>

                  <span className="achievement-status">
                    {item.status}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AcademicAchievements;
