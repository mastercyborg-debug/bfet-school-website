
import ethan from '../../assets/images/staff/ethan-testimonial.jpg';
import leroy from '../../assets/images/staff/leroy-testimonial.jpg';
import ludvig from '../../assets/images/staff/ludvig-testimonial.jpg';
import payton from '../../assets/images/staff/payton-testimonial.jpg';

const testimonials = [
  {
    image: ethan,
    name: 'Mrs. Adeola Showemimo',
    role: 'Parent',
    message:
      "BFET transformed my son's confidence. The academic rigour and moral discipline are unparalleled."
  },
  {
    image: leroy,
    name: 'Mr. Chidi Okonkwo',
    role: 'Parent',
    message:
      'The STEAM labs gave my daughter a head start. Best decision ever!'
  },
  {
    image: ludvig,
    name: 'Dr. Fatima Bello',
    role: 'Parent',
    message:
      'Fantastic teachers, modern facilities, and true emphasis on values.'
  },
  {
    image: payton,
    name: 'Parent Name',
    role: 'Parent',
    message:
      'We appreciate the attention given to academic development, discipline and the overall growth of our children.'
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">

          <span
            className="section-label"
            data-aos="fade-up"
          >
            TESTIMONIALS
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            What Our Community Says
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="250"
          >
            Hear from parents and students about their experiences
            at BFET Schools.
          </p>

        </div>

        {/* Testimonial Carousel */}
        <div
          id="testimonialCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="6000"
        >
          <div className="carousel-inner">

            {testimonials.map((testimonial, index) => (
              <div
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
                key={testimonial.name + index}
              >
                <div className="testimonial-item text-center mx-auto">

                  <div
                    className="testimonial-quote"
                    data-aos="zoom-in"
                    data-aos-once="false"
                  >
                    “
                  </div>

                  <div
                    className="testimonial-text p-4 mx-auto"
                    data-aos="fade-up"
                    data-aos-once="false"
                  >
                    <p className="mb-0">
                      {testimonial.message}
                    </p>
                  </div>

                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="testimonial-image rounded-circle mt-4 mb-3"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    data-aos="zoom-in"
                    data-aos-once="false"
                  />

                  <h5
                    className="mb-1"
                    data-aos="fade-up"
                    data-aos-once="false"
                  >
                    {testimonial.name}
                  </h5>

                  <p
                    className="testimonial-role"
                    data-aos="fade-up"
                    data-aos-once="false"
                  >
                    {testimonial.role}
                  </p>

                </div>
              </div>
            ))}

          </div>

          {/* Carousel Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
            aria-label="Previous testimonial"
          >
            <span className="carousel-control-prev-icon bg-primary rounded-circle" />
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
            aria-label="Next testimonial"
          >
            <span className="carousel-control-next-icon bg-primary rounded-circle" />
          </button>

        </div>
      </div>
    </section>
  );
}

export default Testimonials;
