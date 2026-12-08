
import { HeartHandshake, Laptop, Lightbulb } from 'lucide-react';

function LearningApproach() {
  const approaches = [
    {
      number: '01',
      title: 'Inquiry-Based Learning',
      description:
        'Learners are encouraged to ask questions, explore ideas and develop critical thinking skills. We aim to help students understand concepts rather than simply memorise information.',
      icon: Lightbulb,
    },
    {
      number: '02',
      title: 'Practical and Technology-Supported Learning',
      description:
        'Learning is strengthened through practical activities, creative exploration and the use of technology. Students are encouraged to develop problem-solving skills and apply their knowledge.',
      icon: Laptop,
    },
    {
      number: '03',
      title: 'Character and Personal Development',
      description:
        'Academic growth is supported by values such as integrity, responsibility, resilience, empathy and respect. We encourage learners to become confident and responsible members of society.',
      icon: HeartHandshake,
    },
  ];

  return (
    <section className="learning-approach section-padding">
      <div className="container">
        <div className="learning-approach-heading text-center">
          <span className="section-label">HOW WE LEARN</span>
          <h2>Our Approach to Learning</h2>
          <p>
            We believe meaningful education goes beyond the classroom.
            Our approach encourages curiosity, practical thinking and
            the development of responsible individuals.
          </p>
        </div>

        <div className="row g-4">
          {approaches.map((approach) => {
            const Icon = approach.icon;
            return (
              <div className="col-lg-4 col-md-6" key={approach.number}>
                <div
                  className="learning-approach-card h-100"
                  data-aos="fade-up"
                >
                  <div className="learning-card-top">
                    <span className="learning-number">
                      {approach.number}
                    </span>
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3>{approach.title}</h3>
                  <p>{approach.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default LearningApproach;
