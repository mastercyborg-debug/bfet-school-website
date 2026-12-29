
import bfetlogo from "../../assets/bfetlogo.optimized.png";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight } from 'lucide-react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0">

      <div className="container-fluid p-0">

        {/* Brand */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center border-end px-3 px-lg-5"
        >
          <h2 className="m-0">
            <img
              src={bfetlogo}
              alt="school logo"
              className="navbar-logo me-3"
            />
            BFET SCHOOLS
          </h2>
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="navbar-toggler me-3"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
          aria-controls="navbarCollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarCollapse">

          <div className="navbar-nav ms-auto p-4 p-lg-0">

            <NavLink to="/" end className="nav-item nav-link">
              Home
            </NavLink>

            <NavLink to="/about" className="nav-item nav-link">
              About
            </NavLink>

            <NavLink to="/academics" className="nav-item nav-link">
              Academics
            </NavLink>

            <NavLink to="/admissions" className="nav-item nav-link">
              Admissions
            </NavLink>

            {/* Dropdown */}
            <div className="nav-item dropdown">
              <button
                type="button"
                className="nav-link dropdown-toggle border-0 bg-transparent"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                More
              </button>

              <div className="dropdown-menu bg-light m-0">
                <NavLink to="/staff" className="dropdown-item">
                  Our Staff
                </NavLink>

                <NavLink to="/news" className="dropdown-item">
                  News & Events
                </NavLink>

                <NavLink to="/gallery" className="dropdown-item">
                  Gallery
                </NavLink>
              </div>
            </div>

            <NavLink to="/contact" className="nav-item nav-link">
              Contact
            </NavLink>

          </div>

          {/* Call to Action */}
          <Link
            to="/admissions"
            className="btn apply-btn py-3 px-lg-4 d-none d-lg-block"
          >
            Apply Now
            <ArrowRight className="ms-3" size={16} aria-hidden="true" />
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
