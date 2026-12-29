import { Clock3, MapPin, Phone, Send } from 'lucide-react';

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = encodeURIComponent(
      `Hello BFET Schools,\n\nName: ${form.get('name')}\nEmail: ${form.get('email')}\nSubject: ${form.get('subject')}\n\n${form.get('message')}`,
    );
    window.open(`https://wa.me/234808488729?text=${message}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: "url('/images/hero1.webp')" }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">GET IN TOUCH</span>
            <h1>Contact Us</h1>
            <p>We look forward to hearing from you.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-5">
          <div className="col-lg-5">
            <span className="section-label">CONTACT DETAILS</span>
            <h2 className="section-title mt-2">Visit or call BFET Schools</h2>

            <div className="contact-info-item d-flex mb-4">
              <MapPin className="contact-icon" aria-hidden="true" />
              <div><h3 className="h6">Address</h3><p className="mb-0">18, Ero Family Street, Aboru, Iyana Ipaja, Lagos.</p></div>
            </div>
            <div className="contact-info-item d-flex mb-4">
              <Phone className="contact-icon" aria-hidden="true" />
              <div><h3 className="h6">Phone</h3><a href="tel:+234808488729">+234 808488729</a></div>
            </div>
            <div className="contact-info-item d-flex mb-4">
              <Clock3 className="contact-icon" aria-hidden="true" />
              <div><h3 className="h6">Hours</h3><p className="mb-0">Monday - Friday: 6:30 AM - 6:30 PM</p></div>
            </div>
            <div className="contact-info-item d-flex">
              <Phone className="contact-icon" aria-hidden="true" />
              <div><h3 className="h6">WhatsApp</h3><a href="https://wa.me/234808488729" target="_blank" rel="noreferrer">Chat with BFET Schools</a></div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="contact-form p-4 p-lg-5">
              <h2 className="h4 mb-4">Send us a message</h2>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6"><label className="form-label" htmlFor="name">Your Name</label><input id="name" name="name" className="form-control" required /></div>
                  <div className="col-md-6"><label className="form-label" htmlFor="email">Your Email</label><input id="email" name="email" type="email" className="form-control" required /></div>
                  <div className="col-12"><label className="form-label" htmlFor="subject">Subject</label><input id="subject" name="subject" className="form-control" required /></div>
                  <div className="col-12"><label className="form-label" htmlFor="message">Message</label><textarea id="message" name="message" className="form-control" rows="6" required /></div>
                  <div className="col-12"><button className="btn contact-submit-btn w-100 py-3" type="submit">Send via WhatsApp <Send className="ms-2" size={16} aria-hidden="true" /></button></div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;