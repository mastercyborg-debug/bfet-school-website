
import './styles/main.css';
import './styles/components.css';

import { useEffect } from 'react';
import AOS from 'aos';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import TopBar from './component/TopBar.jsx';
import Navbar from './component/Navbar.jsx';
import Footer from './component/Footer.jsx';

import About from './pages/About.jsx';
import Academics from './pages/Academics.jsx';
import Admissions from './pages/Admissions.jsx';
import News from './pages/News.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';

function App() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <BrowserRouter>
      <TopBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
