
import ethan from '../assets/images/staff/ethan.jpg';
import leroy from '../assets/images/staff/leroy.jpg';
import ludvig from '../assets/images/staff/ludvig.jpg';
import payton from '../assets/images/staff/payton.jpg';

const teamMembers = [
  {
    name: 'Staff Name',
    role: 'School Director',
    image: ethan,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Staff Name',
    role: 'Head of Academics',
    image: leroy,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Staff Name',
    role: 'Senior Teacher',
    image: ludvig,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Staff Name',
    role: 'Administrator',
    image: payton,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  }
];

function TeamSection() {
  return (
    <section id="team" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">
          <span className="section-label">OUR TEAM</span>
          <h2 className="mt-2 mb-3"data-aos="fade-down">
            Meet Our Dedicated Team
          </h2>
          <p>
            Meet the dedicated professionals committed to nurturing
            talent and delivering quality education at BFET Schools.
          </p>
        </div>

        {/* Team Members */}
        <div className="row g-4">
          {teamMembers.map((member,index) => (
            <div className="col-lg-3 col-md-6" 
            key={member.role}
            data-aos="fade-up"
            data-aos-delay={index * 150}>
              <div className="team-item h-100">

                {/* Staff Image */}
                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="img-fluid w-100"
                  />
                </div>

                {/* Social Media */}
                <div className="team-social">
                  <a
                    href={member.facebook}
                    aria-label={`${member.name} Facebook`}
                    className="team-social-link"
                  >
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>

                  <a
                    href={member.twitter}
                    aria-label={`${member.name} Twitter`}
                    className="team-social-link"
                  >
                    <i className="fa-brands fa-twitter"></i>
                  </a>

                  <a
                    href={member.instagram}
                    aria-label={`${member.name} Instagram`}
                    className="team-social-link"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>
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
