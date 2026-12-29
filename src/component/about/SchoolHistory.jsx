function SchoolHistory() {
  const milestones = [
    {
      year: 'Crèche',
      title: 'A Nurturing Beginning',
      description:
        'Our earliest learners receive individualized attention in a safe, loving environment.'
    },
    {
      year: 'Pre-School & Primary',
      title: 'Building Strong Foundations',
      description:
        'Play-based learning and core subjects develop literacy, numeracy, character and confidence.'
    },
    {
      year: 'College',
      title: 'Preparing for the Future',
      description:
        'Secondary learners follow IGCSE and WASSCE pathways supported by mentoring and career guidance.'
    }
  ];

  return (
    <section className="school-history py-5">
      <div className="container py-4">

        <div className="text-center mb-5" data-aos="fade-up">
          <span className="section-label">OUR JOURNEY</span>
          <h2 className="section-title mt-2">Our History & Legacy</h2>
          <p className="history-intro">
            From humble beginnings to a growing educational community,
            our journey reflects a lasting commitment to nurturing future
            generations.
          </p>
        </div>

        <div className="history-timeline">
          {milestones.map((milestone, index) => (
            <div
              className={`history-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={milestone.year}
              data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
            >
              <div className="history-content">
                <span className="history-year">{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="history-legacy-note text-center mt-5" data-aos="fade-up">
          <h3>A Legacy of Learning and Impact</h3>
          <p>
            Through generations of learners, BFET continues to pursue
            its commitment to academic excellence, strong values and
            meaningful contributions to society.
          </p>
          <strong>Learning from Crèche to College</strong>
        </div>

      </div>
    </section>
  );
}

export default SchoolHistory;