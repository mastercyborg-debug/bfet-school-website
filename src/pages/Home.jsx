
import '../styles/home.css';

import HeroCarousel from '../component/HeroCarousel.jsx';
import AboutSection from '../component/AboutSection.jsx';
import ProgrammesSection from '../component/ProgrammesSection.jsx';
import WhyChooseUs from '../component/WhyChooseUs.jsx';
import Testimonials from '../component/Testimonials.jsx';
import NewsEvents from '../component/NewsEvents.jsx';
import TeamSection from '../component/TeamSection.jsx';
import ContactSection from '../component/ContactSection.jsx';

function Home() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <ProgrammesSection />
      <WhyChooseUs />
      <Testimonials />
      <NewsEvents />
      <TeamSection />
      <ContactSection />
    </>
  );
}

export default Home;
