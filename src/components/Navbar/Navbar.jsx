
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* HOSPITAL LOGO + NAME */}
        <a
          href="/"
          className="hospital-brand"
          onClick={closeMenu}
        >
          <div className="hospital-logo">
            <img
              src="/images/aayuv logo.jpeg"
              alt="Ayuv Neuro Hospital Logo"
            />
          </div>

          <div className="hospital-name">
            <h1>Ayuv Neuro</h1>
            <span>& Multi Speciality Hospital</span>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/doctors">Doctors</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>

        {/* DESKTOP APPOINTMENT BUTTON */}
        <a
          href="/appointment"
          className="appointment-btn desktop-appointment"
        >
          Book Appointment
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`mobile-menu-btn ${
            menuOpen ? "menu-active" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div
        id="mobile-navigation"
        className={`mobile-navigation ${
          menuOpen ? "mobile-navigation-open" : ""
        }`}
      >
        <a href="/" onClick={closeMenu}>Home</a>
        <a href="/about" onClick={closeMenu}>About</a>
        <a href="/doctors" onClick={closeMenu}>Doctors</a>
        <a href="/services" onClick={closeMenu}>Services</a>
        <a href="/contact" onClick={closeMenu}>Contact</a>

        <a
          href="/appointment"
          className="mobile-appointment-btn"
          onClick={closeMenu}
        >
          Book Appointment
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
