import { Link } from 'react-router-dom';
import schoolLogo from '../../assets/bfetlogo.png';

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
<footer className="container-fluid footer mt-5 py-5">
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
            <i className="fa-solid fa-location-dot"></i>
            <span>18, Ero Family Street, Aboru, Iyana Ipaja, Lagos.</span>
          </p>

          <p className="footer-contact">
            <i className="fa-solid fa-phone"></i>
            <a href="tel:+234808488729">+234 808488729</a>
          </p>

          <p className="footer-contact">
            <i className="fa-regular fa-clock"></i>
            <span>Mon – Fri: 6:30 AM – 6:30 PM</span>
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
              <i className="fa-solid fa-angle-right"></i>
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
              <i className="fa-solid fa-angle-right"></i>
              {link.name}
            </Link>
          ))}

          <Link className="footer-link" to="/gallery">
            <i className="fa-solid fa-angle-right"></i>
            School Gallery
          </Link>
        </div>

        {/* Social Media */}
        <div className="col-lg-3 col-md-6">
          <h4 className="footer-heading mb-4">Stay Connected</h4>

          <p className="footer-description">
            Stay informed about school news, announcements
            and upcoming activities.
          </p>

          <h6 className="text-white mt-4 mb-3">Follow Us</h6>

          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>

            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" aria-label="X">
              <i className="fa-brands fa-x-twitter"></i>
            </a>

            <a href="#" aria-label="YouTube">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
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