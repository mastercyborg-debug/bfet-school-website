
import { FacebookLogo, InstagramLogo, TwitterLogo } from '@phosphor-icons/react';
import carimg1 from '../../assets/images/staff/carimg1.webp';
import carimg2 from '../../assets/images/staff/carimg2.webp';
import carimg3 from '../../assets/images/staff/carimg3.webp';
import carimg4 from '../../assets/images/staff/carimg4.webp';

const teamMembers = [
  {
    name: 'The School Director',
    role: 'School Director',
    image: carimg1,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Head of Academics',
    role: 'Head of Academics',
    image: carimg2,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Senior Teacher',
    role: 'Senior Teacher',
    image: carimg3,
    facebook: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Administrator',
    role: 'Administrator',
    image: carimg4,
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

                {/* Social Media */}
                <div className="team-social">
                  <a
                    href={member.facebook}
                    aria-label={`${member.name} Facebook`}
                    className="team-social-link"
                  >
                    <FacebookLogo size={16} weight="fill" aria-hidden="true" />
                  </a>

                  <a
                    href={member.twitter}
                    aria-label={`${member.name} Twitter`}
                    className="team-social-link"
                  >
                    <TwitterLogo size={16} weight="fill" aria-hidden="true" />
                  </a>

                  <a
                    href={member.instagram}
                    aria-label={`${member.name} Instagram`}
                    className="team-social-link"
                  >
                    <InstagramLogo size={16} weight="fill" aria-hidden="true" />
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
