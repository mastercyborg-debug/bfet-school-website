
import carimg1 from '../../assets/images/staff/carimg1.optimized.webp';
import carimg2 from '../../assets/images/staff/carimg2.optimized.webp';
import carimg3 from '../../assets/images/staff/carimg3.optimized.webp';
import carimg4 from '../../assets/images/staff/carimg4.optimized.webp';

const teamMembers = [
  {
    name: 'School Leadership',
    role: 'School Leadership',
    image: carimg1
  },
  {
    name: 'Academic Leadership',
    role: 'Academic Leadership',
    image: carimg2
  },
  {
    name: 'Teaching Faculty',
    role: 'Teaching Faculty',
    image: carimg3
  },
  {
    name: 'School Administration',
    role: 'School Administration',
    image: carimg4
  }
];

function TeamSection() {
  return (
    <section id="team" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">

          <span
            className="section-label"
            data-aos="fade-up"
          >
            OUR TEAM
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Meet Our Dedicated Team
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="250"
          >
            Meet the dedicated professionals committed to nurturing
            talent and delivering quality education at BFET Schools.
          </p>

        </div>

        {/* Team Members */}
        <div className="row g-4">
          {teamMembers.map((member, index) => (
            <div
              className="col-lg-3 col-md-6"
              key={member.role}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              data-aos-duration="800"
            >
              <div className="team-item h-100">

                {/* Staff Image */}
                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="img-fluid w-100"
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="600"
                  />
                </div>

                {/* Staff Information */}
                <div className="team-info text-center">
                  <h5>{member.name}</h5>
                  <p>{member.role}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TeamSection;
