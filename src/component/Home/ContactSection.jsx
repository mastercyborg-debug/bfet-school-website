
import { Clock3, Mail, MapPin, Phone, Send } from 'lucide-react';

function ContactSection() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = encodeURIComponent(
      `Hello BFET Schools, I would like to make an enquiry about admissions.\n\nName: ${form.get('name')}\nEmail: ${form.get('email')}\nSubject: ${form.get('subject')}\n\n${form.get('message')}`,
    );
    window.open(`https://wa.me/2348133195229?text=${message}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contact" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">
          <span className="section-label" data-aos="fade-up">
            CONTACT US
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Get In Touch With Us
          </h2>

          <p data-aos="fade-up" data-aos-delay="250">
            Have questions about admissions or our programmes?
            We would be glad to hear from you.
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Information */}
          <div
            className="col-lg-5"
            data-aos="fade-right"
            data-aos-duration="900"
          >
            <h4 className="contact-heading mb-4">
              Contact Information
            </h4>

            <div className="contact-details">

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <h6>Our Address</h6>
                  <p>
                    Primary: 14-16 Olusegun Anjorin Street,
                    Hiltop Estate, Iyana-Ipaja, Lagos.<br />
                    College: 18 Ero Family Street, Aboru, Iyana-Ipaja.
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div>
                  <h6>Phone Number</h6>
                  <p>
                    <a href="tel:+2348133195229">+234 8133195229</a>
                    <br />
                    <a href="tel:+2348026653525">+234 8026653525</a>
                    <br />
                    <a href="tel:+2348053452292">+234 8053452292</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Clock3 size={20} aria-hidden="true" />
                </div>
                <div>
                  <h6>Opening Hours</h6>
                  <p>Monday – Friday: 8:00 AM – 5:00 PM</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <h6>Email Address</h6>
                  <p><a href="mailto:bfetschools@gmail.com">bfetschools@gmail.com</a></p>
                </div>
              </div>

            </div>

            {/* Google Map */}
            <div
              className="contact-map mt-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <iframe
                title="BFET Schools Location"
                src="https://www.google.com/maps?q=14-16%20Olusegun%20Anjorin%20Street%2C%20Hiltop%20Estate%2C%20Iyana-Ipaja%2C%20Lagos&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>

          </div>

          {/* Contact Form */}
          <div
            className="col-lg-7"
            data-aos="fade-left"
            data-aos-duration="900"
          >
            <div className="contact-form">

              <h4 className="contact-heading mb-4">
                Send Us A Message
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label htmlFor="contactName" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contactName"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contactEmail" className="form-label">
                      Your Email
                    </label>
                    <input
                      id="contactEmail"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="contactSubject" className="form-label">
                      Subject
                    </label>
                    <input
                      id="contactSubject"
                      name="subject"
                      type="text"
                      className="form-control"
                      placeholder="Message subject"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="contactMessage" className="form-label">
                      Your Message
                    </label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      className="form-control"
                      rows="6"
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn contact-submit-btn w-100 py-3"
                      type="submit"
                    >
                      Send via WhatsApp
                      <Send className="ms-2" size={16} aria-hidden="true" />
                    </button>
                  </div>

                </div>
              </form>

              <small className="text-muted d-block mt-3">
                Submitting opens WhatsApp with your message ready to send.
              </small>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ContactSection;
