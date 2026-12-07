function EducationalPhilosophy() {
  const principles = [
    {
      number: '01',
      title: 'Inquiry-Driven Learning',
      description:
        'We encourage students to ask questions, explore ideas and discover answers independently. Curiosity is treated as an essential part of learning.'
    },
    {
      number: '02',
      title: 'Emotional Intelligence',
      description:
        'We value emotional wellness, empathy and self-awareness, helping learners develop healthy relationships and understand others.'
    },
    {
      number: '03',
      title: 'Values-Based Education',
      description:
        'Integrity, respect and responsibility are woven into everyday school life, ensuring that academic growth goes hand in hand with character development.'
    }
  ];

  return (
    <section className="educational-philosophy py-5">
      <div className="container py-4">

        <div className="row align-items-center g-5">

          <div className="col-lg-5" data-aos="fade-right">
            <span className="section-label">HOW WE EDUCATE</span>

            <h2 className="philosophy-heading">
              Every Child Is Unique
            </h2>

            <p>
              We believe every child has individual strengths, abilities
              and potential waiting to be discovered.
            </p>

            <p>
              Our educational philosophy focuses on nurturing curiosity,
              building resilience and developing a growth mindset. We go
              beyond textbooks to cultivate critical thinkers,
              problem-solvers and compassionate individuals.
            </p>

            <div className="philosophy-highlight">
              <p>
                Our classrooms are laboratories of discovery, where
                questions are welcomed and challenges become opportunities
                for growth.
              </p>
            </div>
          </div>

          <div className="col-lg-7" data-aos="fade-left">
            <h3 className="principles-heading">
              Our Guiding Principles
            </h3>

            <div className="philosophy-principles">
              {principles.map((principle) => (
                <div
                  className="philosophy-principle"
                  key={principle.number}
                >
                  <span>{principle.number}</span>

                  <div>
                    <h4>{principle.title}</h4>
                    <p>{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default EducationalPhilosophy;