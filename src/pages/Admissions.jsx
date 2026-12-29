import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, GraduationCap, Phone } from 'lucide-react';

function Admissions() {
  const steps = [
    { icon: Phone, title: 'Make an enquiry', text: 'Contact the school to ask about availability and arrange a visit.' },
    { icon: ClipboardCheck, title: 'Schedule an assessment', text: 'Meet with the admissions team and complete the relevant age-appropriate assessment.' },
    { icon: FileText, title: 'Submit documents', text: 'Provide the application form, birth certificate, previous records and required photographs.' },
    { icon: GraduationCap, title: 'Complete enrolment', text: 'Receive admission confirmation, review the fees and complete final registration.' },
  ];

  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: "url('/images/hero1.webp')" }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">JOIN BFET SCHOOLS</span>
            <h1>Admissions</h1>
            <p>Begin a purposeful learning journey with BFET Schools.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-7">
            <span className="section-label">ADMISSION PROCESS</span>
            <h2 className="section-title mt-2">Four simple steps</h2>
            <p>We welcome families seeking quality education, strong values and a supportive learning environment for their children.</p>
          </div>
          <div className="col-lg-5">
            <div className="overview-highlight">
              <h3>Admissions office</h3>
              <p className="mb-2">Call: <a className="text-white" href="tel:+234808488729">+234 808488729</a></p>
              <p className="mb-0">Visit: 18, Ero Family Street, Aboru, Iyana Ipaja, Lagos.</p>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-2">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div className="col-lg-3 col-md-6" key={title}>
              <article className="service-item p-4 h-100">
                <Icon size={32} className="text-primary mb-3" aria-hidden="true" />
                <span className="section-label">STEP {index + 1}</span>
                <h3 className="h5 mt-2">{title}</h3>
                <p className="text-muted mb-0">{text}</p>
              </article>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/contact" className="btn apply-btn py-3 px-4">
            Contact Admissions <ArrowRight className="ms-2" size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Admissions;
