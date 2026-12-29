
import '../styles/home.css';

import hero4 from '../assets/images/hero/hero4.optimized.webp';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import HeroCarousel from '../component/Home/HeroCarousel.jsx';
import AboutSection from '../component/Home/AboutSection.jsx';
import ProgrammesSection from '../component/Home/ProgrammesSection.jsx';
import WhyChooseUs from '../component/Home/WhyChooseUs.jsx';
import TeamSection from '../component/Home/TeamSection.jsx';
import NewsEvents from '../component/Home/NewsEvents.jsx';
import ContactSection from '../component/Home/ContactSection.jsx';

function Home() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <ProgrammesSection />
      <WhyChooseUs />

      <figure className="school-image-break">
        <img
          src={hero4}
          alt="BFET Schools learning environment"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Learning, character and community across every stage.</figcaption>
      </figure>

      <TeamSection />
      <NewsEvents />

      <section className="admissions-transition" aria-label="Admissions 2025 to 2026">
        <div className="container">
          <div className="admissions-transition-inner">
            <div>
              <span>ADMISSIONS</span>
              <h2>2025/2026 Academic Session</h2>
            </div>
            <Link to="/admissions" className="admissions-transition-link">
              View application details
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

export default Home;
