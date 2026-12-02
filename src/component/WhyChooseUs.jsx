
function WhyChooseUs() {
  const features = [
    {
      icon: 'fa-solid fa-user-tie',
      title: 'Qualified Teachers',
      description:
        'Our dedicated teachers provide personalised guidance and support, helping learners build confidence and reach their potential.'
    },
    {
      icon: 'fa-solid fa-flask',
      title: 'Modern Learning Facilities',
      description:
        'Our learning facilities encourage practical exploration, creativity and discovery through engaging educational experiences.'
    },
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Safe Learning Environment',
      description:
        'We promote a supportive and welcoming atmosphere where learners feel secure, respected and ready to learn.'
    },
    {
      icon: 'fa-solid fa-award',
      title: 'Academic Excellence',
      description:
        'We encourage strong academic foundations, critical thinking and the development of skills that prepare learners for the future.'
    }
  ];

  return (
    <section id="features" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">
          <span className="section-label">WHY CHOOSE BFET</span>
          <h2 className="mt-2 mb-3">
            Building Bright Futures Through Quality Education
          </h2>
          <p>
            At BFET Schools, we create an educational experience that
            inspires curiosity, builds character and develops lifelong skills.
          </p>
        </div>

        {/* Features Grid */}
        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-md-6" 
            key={feature.title}
            data-aos="fade-up"
            data-aos-delay={index * 150}>
              <div className="feature-card d-flex align-items-start p-4 h-100">
                <div className="feature-icon flex-shrink-0 me-4">
                  <i className={`${feature.icon} fa-2x`}></i>
                </div>

                <div>
                  <h5 className="mb-2">{feature.title}</h5>
                  <p className="mb-0">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;



/*import learningImage from '../assets/images/hero/hero1.png';

function WhyChooseUs() {
  const features = [
    {
      icon: 'fa-solid fa-user-tie',
      title: 'Qualified Teachers',
      description:
        'Our dedicated teachers provide personalised guidance and support, helping learners build confidence and reach their potential.'
    },
    {
      icon: 'fa-solid fa-flask',
      title: 'Modern Learning Facilities',
      description:
        'Our learning facilities encourage practical exploration, creativity and discovery through engaging educational experiences.'
    },
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Safe Learning Environment',
      description:
        'We promote a supportive and welcoming atmosphere where learners feel secure, respected and ready to learn.'
    },
    {
      icon: 'fa-solid fa-award',
      title: 'Academic Excellence',
      description:
        'We encourage strong academic foundations, critical thinking and the development of skills that prepare learners for the future.'
    }
  ];

  return (
    <section id="features" className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">

          {/* Left Content *}
          <div className="col-lg-6">
            <div className="mb-4">
              <span className="section-label">WHY CHOOSE BFET</span>

              <h2 className="mt-2 mb-3">
                Building Bright Futures Through Quality Education
              </h2>

              <p className="mb-4">
                At BFET Schools, we believe every child deserves an
                educational experience that inspires curiosity,
                builds character and develops lifelong skills.
              </p>
            </div>

            <div className="row g-4">
              {features.map((feature) => (
                <div className="col-sm-6" key={feature.title}>
                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <i className={`${feature.icon} fa-2x text-primary`}></i>
                    </div>

                    <div>
                      <h5>{feature.title}</h5>
                      <p className="mb-0">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image *}
          <div className="col-lg-6">
            <div className="position-relative">
              <img
                src={learningImage}
                alt="Students participating in learning activities"
                className="img-fluid rounded w-100"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
*/