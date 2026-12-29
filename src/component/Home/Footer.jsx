import { Link } from 'react-router-dom';
import schoolLogo from '../../assets/bfetlogo.optimized.png';
import { ChevronRight, Clock3, MapPin, Phone } from 'lucide-react';

function Footer() {
const currentYear = new Date().getFullYear();

const quickLinks = [
{ name: 'About Us', path: '/about' },
{ name: 'Academics', path: '/academics' },
{ name: 'Admissions', path: '/admissions' },
{ name: 'Our Staff', path: '/staff' },
{ name: 'Contact Us', path: '/contact' },
];

const programmeLinks = [
{ name: 'Crèche', path: '/academics' },
{ name: 'Pre-School', path: '/academics' },
{ name: 'Primary School', path: '/academics' },
{ name: 'College', path: '/academics' },
{ name: 'News & Events', path: '/news' },
];

return (
<>
<footer className="container-fluid footer mt-0 py-5">
<div className="container">
<div className="row g-5">

        {/* School Information */}
        <div className="col-lg-3 col-md-6">
          <h4 className="footer-heading mb-4">Get In Touch</h4>

          <div className="footer-brand mb-4">
            <img src={schoolLogo} alt="BFET Schools Logo" />
            <h3>BFET Schools</h3>
          </div>

          <p className="footer-contact">
            <MapPin size={16} aria-hidden="true" />
            <span><strong>Primary:</strong> 14-16 Olusegun Anjorin Street, Hiltop Estate, Iyana-Ipaja.<br /><strong>College:</strong> 18 Ero Family Street, Aboru, Iyana-Ipaja.</span>
          </p>

          <p className="footer-contact">
            <Phone size={16} aria-hidden="true" />
            <a href="tel:+2348133195229">+234 8133195229</a><br /><a href="tel:+2348026653525">+234 8026653525</a><br /><a href="tel:+2348053452292">+234 8053452292</a>
          </p>

          <p className="footer-contact">
            <Clock3 size={16} aria-hidden="true" />
            <span>Mon – Fri: 8:00 AM – 5:00 PM</span>
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-lg-3 col-md-6">
          <h4 className="footer-heading mb-4">Quick Links</h4>

          {quickLinks.map((link) => (
            <Link
              key={link.name}
              className="footer-link"
              to={link.path}
            >
              <ChevronRight size={16} aria-hidden="true" />
              {link.name}
            </Link>
          ))}
        </div>

        {/* Programmes */}
        <div className="col-lg-3 col-md-6">
          <h4 className="footer-heading mb-4">Explore BFET</h4>

          {programmeLinks.map((link) => (
            <Link
              key={link.name}
              className="footer-link"
              to={link.path}
            >
              <ChevronRight size={16} aria-hidden="true" />
              {link.name}
            </Link>
          ))}

          <Link className="footer-link" to="/gallery">
            <ChevronRight size={16} aria-hidden="true" />
            School Gallery
          </Link>
        </div>

        {/* Social Media */}
        <div className="col-lg-3 col-md-6">
          <h4 className="footer-heading mb-4">Stay Connected</h4>

          <p className="footer-description">
            Stay informed about school news and activities.
          </p>
          <a className="footer-link" href="mailto:bfetschools@gmail.com">bfetschools@gmail.com</a>
          <a className="footer-link" href="https://www.facebook.com/bfethomezomeschool" target="_blank" rel="noreferrer">Facebook: @bfethomezomeschool</a>
          <p className="footer-description mt-3 mb-0">
            Accredited by NERDC, Pearson Edexcel International School and the Lagos State Ministry of Education.
          </p>
        </div>

      </div>
    </div>
  </footer>

  {/* Copyright */}
  <div className="container-fluid copyright py-4">
    <div className="container">
      <div className="row align-items-center">

        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
          © {currentYear}{' '}
          <span className="footer-gold">BFET Schools</span>.
          All Rights Reserved.
        </div>

        <div className="col-md-6 text-center text-md-end">
          Website Developed By{' '}
          <span className="footer-gold fw-bold">SamTheCipher</span>
        </div>

      </div>
    </div>
  </div>
</>

);
}

export default Footer;