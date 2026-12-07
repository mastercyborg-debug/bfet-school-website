
import '../styles/home.css';

import HeroCarousel from '../component/Home/HeroCarousel.jsx';
import AboutSection from '../component/Home/AboutSection.jsx';
import ProgrammesSection from '../component/Home/ProgrammesSection.jsx';
import WhyChooseUs from '../component/Home/WhyChooseUs.jsx';
import TeamSection from '../component/Home/TeamSection.jsx';
import Testimonials from '../component/Home/Testimonials.jsx';
import NewsEvents from '../component/Home/NewsEvents.jsx';
import ContactSection from '../component/Home/ContactSection.jsx';

function Home() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <ProgrammesSection />
      <WhyChooseUs />
      <TeamSection />
      <Testimonials />
      <NewsEvents />
      <ContactSection />
    </>
  );
}

export default Home;
