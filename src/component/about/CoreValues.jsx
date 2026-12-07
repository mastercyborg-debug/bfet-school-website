function CoreValues() {
  const values = [
    {
      number: '01',
      title: 'Integrity',
      description: 'Doing what is right with honesty and strong moral principles.'
    },
    {
      number: '02',
      title: 'Resilience',
      description: 'Developing the courage and determination to overcome challenges.'
    },
    {
      number: '03',
      title: 'Critical Thinking',
      description: 'Encouraging learners to question, analyse and make informed decisions.'
    },
    {
      number: '04',
      title: 'Problem Solving',
      description: 'Building the ability to identify challenges and develop practical solutions.'
    },
    {
      number: '05',
      title: 'Positive Mindset',
      description: 'Approaching learning and life with optimism and a willingness to grow.'
    },
    {
      number: '06',
      title: 'Responsibility',
      description: 'Taking ownership of actions, decisions and commitments.'
    },
    {
      number: '07',
      title: 'Compassion',
      description: 'Showing kindness, empathy and consideration for others.'
    },
    {
      number: '08',
      title: 'Excellence',
      description: 'Striving for high standards in learning, conduct and personal development.'
    }
  ];

  const acronym = [
    { letter: 'B', word: 'Bola', meaning: 'Full of wealth' },
    { letter: 'F', word: 'Faith', meaning: 'Our trust is in God' },
    { letter: 'E', word: 'Emmanuel', meaning: 'The presence of God' },
    { letter: 'T', word: 'Toluwani', meaning: 'The school belongs to God' }
  ];

  return (
    <section className="core-values-section py-5">
      <div className="container py-4">

        <div className="row g-5">

          <div className="col-lg-4" data-aos="fade-right">
            <span className="section-label">WHAT WE STAND FOR</span>

            <h2 className="core-values-heading">
              The Values That Define Us
            </h2>

            <p>
              At BFET Schools, education goes beyond academic achievement.
              Our values shape the character of every learner and influence
              how we think, act, learn and relate with others.
            </p>

            <div className="core-values-accent"></div>
          </div>

          <div className="col-lg-8">
            <div className="core-values-list">
              {values.map((value, index) => (
                <div
                  className="core-value-item"
                  key={value.number}
                  data-aos="fade-up"
                  data-aos-delay={index * 60}
                >
                  <span className="core-value-number">
                    {value.number}
                  </span>

                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="bfet-acronym mt-5" data-aos="fade-up">
          <div className="text-center mb-4">
            <span className="section-label">THE MEANING BEHIND OUR NAME</span>
            <h2>More Than a Name</h2>
            <p>
              Each letter in BFET represents a meaningful part of the
              school's identity and foundation.
            </p>
          </div>

          <div className="row g-3">
            {acronym.map((item) => (
              <div className="col-6 col-lg-3" key={item.letter}>
                <div className="acronym-card">
                  <span className="acronym-letter">{item.letter}</span>
                  <h3>{item.word}</h3>
                  <p>{item.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default CoreValues;