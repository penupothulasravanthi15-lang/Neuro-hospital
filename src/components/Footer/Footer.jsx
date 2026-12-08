import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-column footer-about">

          <div className="footer-logo">
            <div className="footer-logo-icon">🧠</div>

            <div>
              <h2>NeuroCare</h2>
              <span>Neurology Hospital</span>
            </div>
          </div>

          <p>
            Providing compassionate and specialized neurological
            care with experienced doctors, advanced technology,
            and patient-centered treatment.
          </p>

          <div className="footer-socials">
            <a href="#facebook">f</a>
            <a href="#instagram">◎</a>
            <a href="#youtube">▶</a>
            <a href="#linkedin">in</a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <a href="/about">About Us</a>
            </li>

            <li>
              <a href="/services">Services</a>
            </li>

            <li>
              <a href="/doctors">Our Doctors</a>
            </li>

            <li>
              <a href="/appointment">Appointment</a>
            </li>

            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>

        </div>

        {/* Services */}
        <div className="footer-column">

          <h3>Our Services</h3>

          <ul>
            <li>
              <a href="#services">Headache & Migraine</a>
            </li>

            <li>
              <a href="#services">Epilepsy & Seizures</a>
            </li>

            <li>
              <a href="#services">Stroke Care</a>
            </li>

            <li>
              <a href="#services">Parkinson's Disease</a>
            </li>

            <li>
              <a href="#services">Vertigo & Dizziness</a>
            </li>

            <li>
              <a href="#services">Neuropathy</a>
            </li>
          </ul>

        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>Contact Us</h3>

          <div className="footer-contact-item">
            <span>📍</span>
            <p>
              123 Healthcare Road,<br />
              City Center,<br />
              Andhra Pradesh, India
            </p>
          </div>

          <div className="footer-contact-item">
            <span>📞</span>
            <p>
              +91 98765 43210
            </p>
          </div>

          <div className="footer-contact-item">
            <span>✉️</span>
            <p>
              info@neurocare.com
            </p>
          </div>

          <div className="footer-emergency">
            <span>24/7 Emergency</span>
            <strong>+91 98765 43210</strong>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © 2026 NeuroCare Neurology Hospital.
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;