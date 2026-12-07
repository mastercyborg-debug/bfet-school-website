function SchoolHistory() {
  const milestones = [
    {
      year: '1992',
      title: 'The Beginning',
      description:
        'BFET Schools was founded by visionary educators with a commitment to providing quality education. The school began with 30 students in a modest building in Ikeja GRA.'
    },
    {
      year: 'Growth',
      title: 'Expanding Our Reach',
      description:
        'Over the years, the school developed its educational programmes, strengthened its learning environment and expanded its presence.'
    },
    {
      year: 'Today',
      title: 'A Growing Educational Community',
      description:
        'BFET Schools now operates across four campuses in Lagos, continuing its commitment to academic development, character formation and lifelong learning.'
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
          <strong>5,000+ Alumni Worldwide</strong>
          <span className="history-note">
            *Alumni figure is provisional and should be confirmed before publication.
          </span>
        </div>

      </div>
    </section>
  );
}

export default SchoolHistory;