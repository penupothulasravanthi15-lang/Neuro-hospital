import Insurance from "../components/Insurance/Insurance";
import "./Home.css";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";


function Home() {
  return (
    <main className="home-page">




      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="hero">

        <div className="hero-container">

          {/* LEFT CONTENT */}

          <div className="hero-content">

            <span className="hero-small-title">
              ADVANCED NEUROLOGY CARE
            </span>

            <h1>
              Expert Care for Your
              <span>
                Brain & Nervous System
              </span>
            </h1>

            <p className="hero-description">
              Ayuv Neuro & Multi Speciality Hospital provides
              comprehensive neurological and multispeciality
              care with experienced doctors, modern technology,
              and compassionate treatment.
            </p>


            {/* BUTTONS */}

            <div className="hero-buttons">

              <a href="/appointment" className="primary-btn">
                <span className="button-icon">
                  ▣
                </span>

                Book Appointment
              </a>


              <a
                href="tel:+919876543210"
                className="secondary-btn"
              >
                <span className="button-icon">
                  ☎
                </span>

                Call Now
              </a>

            </div>


            {/* STATS */}

            <div className="hero-info">

              <div className="info-item">

                <strong>
                  24/7
                </strong>

                <span>
                  Emergency Care
                </span>

              </div>


              <div className="info-divider"></div>


              <div className="info-item">

                <strong>
                  10+
                </strong>

                <span>
                  Years Experience
                </span>

              </div>


              <div className="info-divider"></div>


              <div className="info-item">

                <strong>
                  5K+
                </strong>

                <span>
                  Patients Served
                </span>

              </div>

            </div>

          </div>


          {/* RIGHT HERO IMAGE */}

          <div className="hero-visual">

            <div className="hero-circle-bg"></div>


            <div className="hero-image-circle">

              <img
                src="/images/ayuv-hero-doctor.png"
                alt="Ayuv Neuro medical specialists"
              />

            </div>


            <div className="decorative-dot dot-one"></div>

            <div className="decorative-dot dot-two"></div>

            <div className="decorative-dot dot-three"></div>


            {/* FLOATING CARD */}

            <div className="doctor-card">

              <div className="doctor-icon">
                🧠
              </div>

            </div>

          </div>

        </div>

      </section>

      <WhyChooseUs />

      {/* =================================================
          INSURANCE
      ================================================= */}

      <Insurance />


      {/* =================================================
          HOME SERVICE CARDS
      ================================================= */}

            {/* =================================================
          HOME SERVICE CARDS
      ================================================= */}

      <section className="home-navigation">

        <div className="home-navigation-container">

          {/* CARD 1 - SERVICES */}
          <div className="home-navigation-card">
            <span className="home-card-number">01</span>

            <div className="home-card-icon">🧠</div>

            <h3>Neurology Services</h3>

            <p>
              Specialized neurological diagnosis,
              treatment and rehabilitation.
            </p>

            <a href="/services">
              Explore Services <span>→</span>
            </a>
          </div>

          {/* CARD 2 - DOCTORS */}
          <div className="home-navigation-card">
            <span className="home-card-number">02</span>

            <div className="home-card-icon">👨‍⚕️</div>

            <h3>Our Doctors</h3>

            <p>
              Meet our experienced neurological
              specialists and medical team.
            </p>

            <a href="/doctors">
              Meet Our Doctors <span>→</span>
            </a>
          </div>

          {/* CARD 3 - APPOINTMENT */}
          <div className="home-navigation-card">
            <span className="home-card-number">03</span>

            <div className="home-card-icon">📅</div>

            <h3>Appointment</h3>

            <p>
              Schedule a consultation with our
              neurological specialists.
            </p>

            <a href="/appointment">
              Book Appointment <span>→</span>
            </a>
          </div>

          {/* CARD 4 - CONTACT */}
          <div className="home-navigation-card">
            <span className="home-card-number">04</span>

            <div className="home-card-icon">📍</div>

            <h3>Contact Us</h3>

            <p>
              Contact our hospital team for
              assistance and directions.
            </p>

            <a href="/contact">
              Contact Us <span>→</span>
            </a>
          </div>

        </div>

      </section>



      {/* HOSPITAL FACILITIES SECTION */}
      <section className="home-facilities-section">
        <div className="home-container">

          <div className="home-section-heading">
            <span>OUR HOSPITAL FACILITIES</span>

            <h2>
              Better Facilities for
              <strong> Better Patient Care</strong>
            </h2>

            <p>
              A comfortable and supportive hospital environment,
              with a focus on patient safety, accessibility,
              and appropriate medical equipment.
            </p>
          </div>

          <div className="home-facilities-grid">

            {/* Emergency Facilities */}
            <article className="home-facility-card">
              <div className="home-facility-image">
                <img
                  src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80"
                  alt="Hospital emergency care area"
                  loading="lazy"
                />
                <span className="home-facility-icon">🚑</span>
              </div>

              <div className="home-facility-info">
                <span className="home-facility-number">01</span>

                <h3>Emergency & Patient Safety</h3>

                <p>
                  Clear emergency exit routes, accessible corridors,
                  safety signage, and appropriate emergency response
                  arrangements help support patient and visitor safety.
                </p>

                <a href="/contact">Contact Hospital →</a>
              </div>
            </article>

            {/* Patient Rooms */}
            <article className="home-facility-card">
              <div className="home-facility-image">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
                  alt="Comfortable hospital patient room"
                  loading="lazy"
                />
                <span className="home-facility-icon">🛏️</span>
              </div>

              <div className="home-facility-info">
                <span className="home-facility-number">02</span>

                <h3>Comfortable Patient Rooms</h3>

                <p>
                  Clean, comfortable patient accommodation designed
                  to support rest, privacy, and a more reassuring
                  hospital stay. Ask about available room options
                  and charges.
                </p>

                <a href="/contact">Enquire About Rooms →</a>
              </div>
            </article>

            {/* Medical Equipment */}
            <article className="home-facility-card">
              <div className="home-facility-image">
                <img
                  src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80"
                  alt="Medical equipment used in healthcare"
                  loading="lazy"
                />
                <span className="home-facility-icon">🩺</span>
              </div>

              <div className="home-facility-info">
                <span className="home-facility-number">03</span>

                <h3>Medical Equipment & Diagnostics</h3>

                <p>
                  Appropriate medical equipment supports clinical
                  assessment, patient monitoring, and treatment.
                  Contact the hospital to confirm specific diagnostic
                  facilities and equipment availability.
                </p>

                <a href="/specialities">Explore Specialities →</a>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* ABOUT AYUV HOSPITAL */}
      <section className="home-about-section">
        <div className="home-container home-about-grid">
          <div className="home-about-image">
            <img
              src="/images/ayuv-pamplet.jpg"
              alt="Doctor providing patient care"
              loading="lazy"
            />
            <div className="home-about-badge">
              <span>🩺</span>
              <strong>Care with Compassion</strong>
              <small>Patient-focused healthcare</small>
            </div>
          </div>

          <div className="home-about-content">
            <span className="home-section-label">WELCOME TO AYUV</span>
            <h2>
              Healthcare That Puts
              <strong> Patients First</strong>
            </h2>
            <p>
              At Ayuv Neuro & Multi Speciality Hospital, we aim to
              provide a supportive healthcare experience through
              attentive care, medical consultations, and a
              comfortable environment for patients and families.
            </p>

            <div className="home-about-points">
              <div>✓ Patient-focused care</div>
              <div>✓ Comfortable treatment environment</div>
              <div>✓ Guidance for patients and families</div>
              <div>✓ Appointment support</div>
            </div>

            <a href="/about" className="home-more-btn">
              Discover Our Hospital →
            </a>
          </div>
        </div>
      </section>

      {/* NEUROLOGY CARE */}
      <section className="home-neuro-section">
        <div className="home-container">
          <div className="home-section-heading">
            <span>OUR AREAS OF CARE</span>
            <h2>
              Specialized Care for Your
              <strong> Brain & Nervous System</strong>
            </h2>
            <p>
              Explore neurological care options and speak with
              a qualified specialist about your symptoms.
            </p>
          </div>

          <div className="home-neuro-grid">
            <article className="home-neuro-card">
              <div className="home-neuro-icon">🧠</div>
              <h3>Neurology Consultation</h3>
              <p>
                Medical evaluation and guidance for concerns
                affecting the brain, nerves, and nervous system.
              </p>
              <a href="/specialities">Learn More →</a>
            </article>

            <article className="home-neuro-card">
              <div className="home-neuro-icon">💙</div>
              <h3>Stroke Care</h3>
              <p>
                Medical assessment and appropriate care planning
                for stroke-related concerns.
              </p>
              <a href="/specialities">Learn More →</a>
            </article>

            <article className="home-neuro-card">
              <div className="home-neuro-icon">🩺</div>
              <h3>Headache & Migraine</h3>
              <p>
                Specialist assessment for recurring headaches,
                migraine symptoms, and related concerns.
              </p>
              <a href="/specialities">Learn More →</a>
            </article>

            <article className="home-neuro-card">
              <div className="home-neuro-icon">🦴</div>
              <h3>Nerve & Spine Care</h3>
              <p>
                Consultation for selected nerve-related symptoms,
                back pain, and spine-related concerns.
              </p>
              <a href="/specialities">Learn More →</a>
            </article>
          </div>

          <p className="home-neuro-note">
            Please contact the hospital to confirm available
            specialities and services.
          </p>
        </div>
      </section>

      {/* HOW TO GET STARTED */}
      <section className="home-patient-guide">
        <div className="home-container">
          <div className="home-section-heading">
            <span>YOUR CARE JOURNEY</span>
            <h2>Getting Started Is Simple</h2>
            <p>
              Follow these steps to arrange your hospital visit.
            </p>
          </div>

          <div className="home-guide-grid">
            <article className="home-guide-card">
              <span className="home-guide-number">01</span>
              <h3>Book a Consultation</h3>
              <p>
                Contact the hospital to enquire about appointments
                and available consultation times.
              </p>
            </article>

            <article className="home-guide-card">
              <span className="home-guide-number">02</span>
              <h3>Prepare Your Records</h3>
              <p>
                Bring relevant medical reports, prescriptions,
                scan results, and your current medication list.
              </p>
            </article>

            <article className="home-guide-card">
              <span className="home-guide-number">03</span>
              <h3>Meet Your Doctor</h3>
              <p>
                Discuss your symptoms, medical history, and
                questions with your treating doctor.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FINAL APPOINTMENT BANNER */}
      <section className="home-final-cta">
        <div className="home-container home-final-cta-inner">
          <div>
            <span>WE ARE HERE TO HELP</span>
            <h2>Take the Next Step in Your Healthcare Journey</h2>
            <p>
              Contact Ayuv Neuro & Multi Speciality Hospital
              to enquire about consultations and available services.
            </p>
          </div>

          <div className="home-final-cta-buttons">
            <a href="/appointment" className="home-cta-primary">
              Book Appointment →
            </a>
            <a href="/contact" className="home-cta-secondary">
              Contact Us
            </a>
          </div>
        </div>
      </section>



    </main>
  );
}

export default Home;