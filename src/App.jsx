import 'aos/dist/aos.css';

import './styles/main.css';
import './styles/components.css';

import { lazy, Suspense, useEffect } from 'react';
import AOS from 'aos';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import TopBar from './component/Home/TopBar.jsx';
import Navbar from './component/Home/Navbar.jsx';
import Footer from './component/Home/Footer.jsx';

import Home from './pages/Home.jsx';

const About = lazy(() => import('./pages/About.jsx'));
const Academics = lazy(() => import('./pages/Academics.jsx'));
const Admissions = lazy(() => import('./pages/Admissions.jsx'));
const News = lazy(() => import('./pages/News.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Staff = lazy(() => import('./pages/Staff.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const routeTitles = {
      '/': 'BFET Schools | Holistic Education in Lagos',
      '/about': 'About BFET Schools',
      '/academics': 'Academics | BFET Schools',
      '/admissions': 'Admissions | BFET Schools',
      '/news': 'News & Events | BFET Schools',
      '/contact': 'Contact BFET Schools',
      '/staff': 'Our Staff | BFET Schools',
      '/gallery': 'School Gallery | BFET Schools',
    };

    document.title = routeTitles[pathname] || 'Page Not Found | BFET Schools';
  }, [pathname]);

  return null;
}

function App() {

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: false,
      offset: 80,
      mirror: false,
    });
  }, []);


  return (
   <HashRouter>
      <ScrollToTop />
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        Skip to main content
      </a>
      <TopBar />
      <Navbar />

      <Suspense fallback={<div className="container py-5" role="status">Loading page...</div>}>
        <div id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </Suspense>

      <Footer />
   </HashRouter>
  );
}

export default App;
