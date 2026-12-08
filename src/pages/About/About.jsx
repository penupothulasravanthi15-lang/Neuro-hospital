
import { Link } from "react-router-dom";
import "./About.css";

const GOOGLE_MAPS_360_URL = "https://maps.app.goo.gl/WNFK5uU2cZNWcYxc6";

function About() {
  return (
    <main className="about-page">
      {/* Hospital Hero */}
      <section className="about-hero">
        <img
          className="about-hero-image"
          src="/hospital/hospital-building.jpg"
          alt="Ayuv Neuro and Multi Speciality Hospital"
        />

        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="about-eyebrow">WELCOME TO AYUV</span>

          <h1>
            Healing Lives with
            <strong> Expertise, Compassion & Trust</strong>
          </h1>

          <p>
            Dedicated neurological and multispeciality healthcare
            with a focus on patient comfort, care and well-being.
          </p>

          <div className="about-hero-buttons">
            <Link to="/appointment" className="about-primary-btn">
              Book an Appointment
            </Link>

            <a
              href={GOOGLE_MAPS_360_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-view-btn"
            >
              ◎ Explore 360° Hospital View
            </a>
          </div>
        </div>

        <div className="about-hero-label">
          <span>AYUV</span>
          <small>NEURO & MULTI SPECIALITY HOSPITAL</small>
        </div>
      </section>

      {/* About the Hospital */}
      <section className="about-intro">
        <div className="about-intro-container">
          <div className="about-intro-image">
            <img
              src="/hospital/consultation-room.jpg"
              alt="Ayuv Hospital consultation room"
              loading="lazy"
            />

            <div className="about-image-caption">
              <span>✚</span>
              <div>
                <strong>Care You Can Trust</strong>
                <p>Patient-focused healthcare</p>
              </div>
            </div>
          </div>

          <div className="about-intro-content">
            <span className="about-section-label">ABOUT OUR HOSPITAL</span>

            <h2>
              Your Health Is Our
              <strong> Priority</strong>
            </h2>

            <p>
              Ayuv Neuro & Multi Speciality Hospital is committed
              to providing attentive healthcare in a supportive
              and comfortable environment.
            </p>

            <p>
              Our hospital combines specialist consultations,
              clinical assessment and appropriate medical
              equipment to support patient evaluation and care.
              We aim to treat every patient with dignity,
              compassion and respect.
            </p>

            <div className="about-benefits">
              <div>
                <span>✓</span>
                Specialist consultations
              </div>
              <div>
                <span>✓</span>
                Patient-focused care
              </div>
              <div>
                <span>✓</span>
                Comfortable consultation rooms
              </div>
              <div>
                <span>✓</span>
                Multispeciality healthcare
              </div>
            </div>

            <Link to="/services" className="about-text-link">
              Explore Our Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Hospital Gallery */}
      <section className="about-gallery">
        <div className="about-gallery-heading">
          <span className="about-section-label">INSIDE AYUV</span>
          <h2>Our Hospital Environment</h2>
          <p>
            Take a look at our hospital spaces and consultation facilities.
          </p>
        </div>

        <div className="about-gallery-grid">
          <figure>
            <img
              src="/hospital/hospital-building.jpg"
              alt="Ayuv Hospital exterior"
              loading="lazy"
            />
            <figcaption>Our Hospital</figcaption>
          </figure>

          <figure>
            <img
              src="/hospital/consultation-room-2.jpg"
              alt="Hospital consultation area"
              loading="lazy"
            />
            <figcaption>Consultation Facilities</figcaption>
          </figure>

          <figure>
            <img
              src="/hospital/medical-equipment.jpg"
              alt="Medical and examination equipment"
              loading="lazy"
            />
            <figcaption>Medical Equipment</figcaption>
          </figure>
        </div>
      </section>

      {/* Mission, Vision and Values */}
      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-section-label">WHAT GUIDES US</span>
          <h2>Our Mission, Vision & Values</h2>
        </div>

        <div className="about-values-grid">
          <article className="about-value-card">
            <div className="about-value-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide compassionate, responsible and quality
              healthcare while supporting patients throughout
              their treatment journey.
            </p>
          </article>

          <article className="about-value-card">
            <div className="about-value-icon">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To build patient trust through professional
              healthcare, continuous improvement and a
              welcoming hospital environment.
            </p>
          </article>

          <article className="about-value-card">
            <div className="about-value-icon">💙</div>
            <h3>Our Values</h3>
            <p>
              Compassion, integrity, respect and professionalism
              guide the care and attention we offer to patients
              and their families.
            </p>
          </article>
        </div>
      </section>

      {/* Appointment Call to Action */}
      <section className="about-cta">
        <div>
          <span>WE ARE HERE TO HELP</span>
          <h2>Make Your Health a Priority</h2>
          <p>
            Contact our hospital to enquire about consultations
            and available services.
          </p>
        </div>

        <Link to="/appointment" className="about-cta-btn">
          Book an Appointment →
        </Link>
      </section>
    </main>
  );
}

export default About;
