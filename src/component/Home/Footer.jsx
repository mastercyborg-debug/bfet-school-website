import { Link } from 'react-router-dom';
import schoolLogo from '../../assets/bfetlogo.png';
import { ChevronRight, Clock3, MapPin, Phone } from 'lucide-react';
import {
  FacebookLogo,
  InstagramLogo,
  XLogo,
  YoutubeLogo,
} from '@phosphor-icons/react';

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
            <MapPin size={16} aria-hidden="true" />
            <span>18, Ero Family Street, Aboru, Iyana Ipaja, Lagos.</span>
          </p>

          <p className="footer-contact">
            <Phone size={16} aria-hidden="true" />
            <a href="tel:+234808488729">+234 808488729</a>
          </p>

          <p className="footer-contact">
            <Clock3 size={16} aria-hidden="true" />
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
            Stay informed about school news, announcements
            and upcoming activities.
          </p>

          <h6 className="text-white mt-4 mb-3">Follow Us</h6>

          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <FacebookLogo size={18} weight="fill" aria-hidden="true" />
            </a>

            <a href="#" aria-label="Instagram">
              <InstagramLogo size={18} weight="fill" aria-hidden="true" />
            </a>

            <a href="#" aria-label="X">
              <XLogo size={18} weight="fill" aria-hidden="true" />
            </a>

            <a href="#" aria-label="YouTube">
              <YoutubeLogo size={18} weight="fill" aria-hidden="true" />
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