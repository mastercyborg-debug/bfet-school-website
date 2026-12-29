import carimg1 from '../assets/images/staff/carimg1.optimized.webp';
import carimg2 from '../assets/images/staff/carimg2.optimized.webp';
import carimg3 from '../assets/images/staff/carimg3.optimized.webp';
import carimg4 from '../assets/images/staff/carimg4.optimized.webp';
import heroImage from '../assets/images/hero/hero1.optimized.webp';

const staffMembers = [
  { name: 'School Director', role: 'School Leadership', image: carimg1 },
  { name: 'Head of Academics', role: 'Academic Leadership', image: carimg2 },
  { name: 'Senior Teacher', role: 'Teaching Faculty', image: carimg3 },
  { name: 'Administrator', role: 'School Administration', image: carimg4 },
];

function Staff() {
  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">MEET OUR COMMUNITY</span>
            <h1>Our Staff</h1>
            <p>The people supporting every learner's growth.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="section-label">DEDICATED PROFESSIONALS</span>
          <h2 className="section-title mt-2">Learn. Lead. Inspire.</h2>
        </div>

        <div className="row g-4">
          {staffMembers.map((member) => (
            <article className="col-lg-3 col-md-6" key={member.role}>
              <div className="team-item h-100">
                <div className="team-image">
                  <img src={member.image} alt={member.name} className="img-fluid w-100" loading="lazy" />
                </div>
                <div className="team-info text-center">
                  <h2 className="h5">{member.name}</h2>
                  <p>{member.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Staff;
