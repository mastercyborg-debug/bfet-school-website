
function PreschoolProgram() {
  const learningAreas = [
    {
      icon: 'fa-book-open',
      title: 'Phonics and Early Reading',
      description: 'Building language awareness, sound recognition and early reading skills.'
    },
    {
      icon: 'fa-calculator',
      title: 'Early Numeracy',
      description: 'Introducing numbers and basic mathematical concepts through games and practical activities.'
    },
    {
      icon: 'fa-palette',
      title: 'Creative Expression',
      description: 'Encouraging imagination and self-expression through arts and creative activities.'
    },
    {
      icon: 'fa-language',
      title: 'French Language',
      description: 'Introducing children to basic French vocabulary and language experiences.'
    },
    {
      icon: 'fa-tree',
      title: 'Outdoor Exploration',
      description: 'Providing opportunities to explore, discover and learn from the environment.'
    },
    {
      icon: 'fa-people-group',
      title: 'Social Development',
      description: 'Developing communication, cooperation and emotional awareness.'
    }
  ];

  return (
    <section className="preschool-program py-5">
      <div className="container py-4">

        <div className="row g-5 align-items-center">

          {/* Programme introduction */}
          <div className="col-lg-5" data-aos="fade-right">
            <span className="section-label">
              EARLY YEARS EDUCATION
            </span>

            <h2 className="section-title mt-2">
              Pre-School
            </h2>

            <span className="preschool-age">
              1 year 6 months – 5 years
            </span>

            <p className="preschool-description">
              Our Pre-School programme creates a joyful first
              school experience through play-based learning.
              Children develop foundational skills in literacy,
              numeracy and social-emotional development in an
              engaging and supportive environment.
            </p>

            <div className="preschool-goal">
              <i className="fa-solid fa-lightbulb"></i>
              <div>
                <h3>Our Goal</h3>
                <p>
                  To nurture curiosity, confidence and a lifelong
                  love of learning from the earliest years.
                </p>
              </div>
            </div>

          </div>

          {/* Learning areas */}
          <div className="col-lg-7" data-aos="fade-left">
            <div className="preschool-learning">
              <h3>What Children Learn</h3>
              <p className="preschool-learning-intro">
                Our curriculum introduces essential skills through
                meaningful activities and guided experiences.
              </p>

              <div className="row g-3">
                {learningAreas.map((area, index) => (
                  <div
                    className="col-md-6"
                    key={area.title}
                    data-aos="fade-up"
                    data-aos-delay={index * 60}
                  >
                    <div className="preschool-learning-item">
                      <i className={`fa-solid ${area.icon}`}></i>
                      <h4>{area.title}</h4>
                      <p>{area.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Termly event */}
        <div className="preschool-showcase mt-5" data-aos="fade-up">
          <div className="preschool-showcase-icon">
            <i className="fa-solid fa-star"></i>
          </div>

          <div>
            <span>EVERY TERM</span>
            <h3>Learning Showcase</h3>
            <p>
              Each term concludes with a Learning Showcase,
              giving children an opportunity to share their
              experiences, creativity and progress.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PreschoolProgram;
