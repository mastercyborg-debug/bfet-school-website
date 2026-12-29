import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, GraduationCap, Phone } from 'lucide-react';
import heroImage from '../assets/images/hero/hero1.optimized.webp';

function Admissions() {
  const steps = [
    { icon: FileText, title: 'Complete Application', text: 'Fill out the admission form available at the administrative office.' },
    { icon: ClipboardCheck, title: 'Entrance Assessment', text: 'Complete a written test covering English, Mathematics and General Paper.' },
    { icon: Phone, title: 'Admission Interview', text: 'Meet with the admissions team to discuss the child’s needs and school fit.' },
    { icon: GraduationCap, title: 'Receive Offer', text: 'Successful candidates receive an admission offer letter.' },
    { icon: ClipboardCheck, title: 'Complete Enrollment', text: 'Submit registration documents and complete the required fee payment.' },
  ];

  const requirements = [
    { level: 'Crèche & Nursery', items: ['Birth certificate', 'Immunization records', 'Parent/guardian identification'] },
    { level: 'Primary School', items: ['Previous school report cards', 'Birth certificate', '2 passport photographs'] },
    { level: 'College (Secondary)', items: ['Previous school report cards (last 2 years)', 'Birth certificate', '2 passport photographs', 'Transfer letter, if applicable', 'Entrance examination result'] },
  ];

  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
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
            <h2 className="section-title mt-2">Five application steps</h2>
            <p>We welcome families seeking quality education, strong values and a supportive learning environment for their children.</p>
          </div>
          <div className="col-lg-5">
            <div className="overview-highlight">
              <h3>Admissions Office</h3>
              <p className="mb-2">2025/2026 Academic Session</p>
              <p className="mb-2">Application Deadline: August 31, 2026</p>
              <p className="mb-2">Call: <a className="text-white" href="tel:+2348133195229">+234 8133195229</a></p>
              <p className="mb-0">Email: <a className="text-white" href="mailto:bfetschools@gmail.com">bfetschools@gmail.com</a></p>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-2">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div className="col-md-4 col-lg-2" key={title}>
              <article className="service-item p-4 h-100">
                <Icon size={32} className="text-primary mb-3" aria-hidden="true" />
                <span className="section-label">STEP {index + 1}</span>
                <h3 className="h5 mt-2">{title}</h3>
                <p className="text-muted mb-0">{text}</p>
              </article>
            </div>
          ))}
        </div>

        <div className="row g-4 mt-4">
          {requirements.map((section) => (
            <div className="col-md-4" key={section.level}>
              <article className="overview-highlight h-100">
                <h3>{section.level}</h3>
                <ul className="mt-3 mb-0 ps-3">
                  {section.items.map((item) => <li className="mb-2" key={item}>{item}</li>)}
                </ul>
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
