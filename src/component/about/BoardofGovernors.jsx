
import { UsersRound } from 'lucide-react';

function BoardOfGovernors() {
  const governors = [
    {
      name: 'Chief Mrs. Folake Adebayo',
      position: 'Chairperson',
      background: 'Former Commissioner for Education, Lagos State'
    },
    {
      name: 'Prof. James O. Akinwale',
      position: 'Board Member',
      background: 'Dean, Faculty of Education, University of Lagos'
    },
    {
      name: 'Mr. Michael Eze',
      position: 'Board Member',
      background: 'CEO, EduGlobal Consulting'
    },
    {
      name: 'Dr. Sarah Williams',
      position: 'Board Member',
      background: 'International Baccalaureate Consultant'
    },
    {
      name: 'Amb. (Rev.) Peter Okonkwo',
      position: 'Board Member',
      background: 'Clergy and Community Leader'
    }
  ];

  return (
    <section className="board-section py-5">
      <div className="container py-4">

        <div className="text-center mb-5" data-aos="fade-up">
          <span className="section-label">OUR GOVERNANCE</span>
          <h2 className="section-title mt-2">
            Board of Governors
          </h2>
          <p className="board-intro">
            Guided by experience, integrity and a shared commitment
            to educational excellence, our Board provides strategic
            direction and supports the school's long-term vision.
          </p>
        </div>

        <div className="board-list">
          {governors.map((governor, index) => (
            <div
              className="board-member"
              key={governor.name}
              data-aos="fade-up"
              data-aos-delay={index * 70}
            >
              <div className="board-member-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="board-member-info">
                <h3>{governor.name}</h3>
                <span>{governor.position}</span>
                <p>{governor.background}</p>
              </div>

              <div className="board-member-icon">
                <UsersRound size={24} aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <div className="board-footer" data-aos="fade-up">
          <h3>Leadership With Purpose</h3>
          <p>
            Our Board works to uphold strong governance, encourage
            continuous improvement and maintain educational standards
            that serve our learners and wider community.
          </p>
        </div>

      </div>
    </section>
  );
}

export default BoardOfGovernors;
