function SchoolOverview() {
  const statistics = [
    { number: '4', label: 'Learning Stages' },
    { number: 'IGCSE', label: 'International Pathway' },
    { number: 'WASSCE', label: 'West African Pathway' },
    { number: '100%', label: 'Placement Test Pass Report' },
  ];

  return (
    <section className="school-overview py-5">
      <div className="container py-4">

        <div className="row align-items-center g-5">

          <div className="col-lg-7" data-aos="fade-right">
            <span className="section-label">WHO WE ARE</span>

            <h2 className="section-title mt-2">
              Building Character, Inspiring Excellence
            </h2>

            <p>
              BFET Schools stands as a beacon of holistic education,
              blending the finest Nigerian values with a global outlook.
              Our approach, structured yet nurturing, ensures every child
              discovers their unique potential.
            </p>

            <p>
              Through personalised mentoring, a supportive learning
              environment and a vibrant co-curricular culture, we aim to
              develop confident, compassionate and responsible leaders.
            </p>

            <p>
              Our Crèche, Pre-School, Primary and College programmes provide
              structured learning pathways for each stage of development.
            </p>
          </div>

          <div className="col-lg-5" data-aos="fade-left">
            <div className="overview-highlight">
              <h3>More Than Education</h3>
              <p>
                We prepare learners not only for academic success but
                also for the responsibilities and opportunities of life.
              </p>
              <span>Prepared for life, grounded in values.</span>
            </div>
          </div>

        </div>

        <div className="row g-4 mt-4">
          {statistics.map((stat, index) => (
            <div
              className="col-6 col-lg-3"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="overview-stat">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SchoolOverview;