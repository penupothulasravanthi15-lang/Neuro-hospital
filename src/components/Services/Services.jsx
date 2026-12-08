
import "./Services.css";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Headache & Migraine",
    description:
      "Professional evaluation and personalized care for headaches, migraine and recurring head pain.",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=800&q=80",
    icon: "🧠",
  },
  {
    title: "Epilepsy & Seizures",
    description:
      "Neurological assessment and treatment planning for epilepsy and seizure-related conditions.",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
    icon: "⚡",
  },
  {
    title: "Stroke Care",
    description:
      "Neurological evaluation, stroke prevention guidance and ongoing recovery support.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    icon: "❤️",
  },
  {
    title: "Parkinson's Disease",
    description:
      "Individualized care for movement difficulties, tremors and related neurological symptoms.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    icon: "🩺",
  },
  {
    title: "Vertigo & Dizziness",
    description:
      "Assessment of balance problems, dizziness and vertigo to help identify possible causes.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80",
    icon: "🌀",
  },
  {
    title: "Neuropathy",
    description:
      "Evaluation of nerve-related pain, numbness, tingling and weakness.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
    icon: "💙",
  },
  {
    title: "Memory Disorders",
    description:
      "Assessment of memory concerns and cognitive changes with appropriate clinical guidance.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    icon: "🧩",
  },
  {
    title: "Spine & Nerve Disorders",
    description:
      "Specialist assessment for neurological problems affecting the spine, nerves and movement.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80",
    icon: "🦴",
  },
];

function Services() {
  return (
    <main className="services-page">
      {/* HERO BANNER */}
      <section className="services-hero">
        <img
          className="services-hero-image"
          src="/images/services-hero-page.webp"
          alt="Neurology care at Ayuv Hospital"
        />

        <div className="services-hero-overlay">
          <div className="services-hero-content">
            <span className="services-eyebrow">
              AYUV NEURO & MULTI SPECIALITY HOSPITAL
            </span>

            <span className="services-hero-label">
              SPECIALIST CARE • COMPASSIONATE PEOPLE
            </span>

            <h1>
              Expert Neurology Care for Your
              <strong>Brain, Spine &amp; Nerves</strong>
            </h1>

            <p>
              Compassionate care, specialist evaluation and personalized
              treatment guidance for neurological conditions.
            </p>

            <div className="services-hero-buttons">
              <Link to="/appointment" className="services-primary-btn">
                Book an Appointment <span>→</span>
              </Link>

              <a
                href="tel:+918832477666"
                className="services-outline-btn"
              >
                <span aria-hidden="true">☎</span> Call Hospital
              </a>
            </div>

            <div className="services-hero-note">
              <span>✓</span>
              Patient-focused neurological care
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section" id="services">
        <div className="services-container">
          <div className="services-heading">
            <span>OUR SPECIALITIES</span>

            <h2>
              Comprehensive Care for
              <strong> Every Neurological Need</strong>
            </h2>

            <p>
              Explore our neurological services and connect with our hospital
              team for information about appointments and care.
            </p>
          </div>

          {/* SERVICE CARDS */}
          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-image-wrap">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="service-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link
                    to="/appointment"
                    className="service-link"
                  >
                    Book Consultation <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* CONTACT BANNER */}
          <div className="services-cta">
            <div className="services-cta-icon" aria-hidden="true">
              ✚
            </div>

            <div className="services-cta-content">
              <span>WE ARE HERE TO HELP</span>
              <h2>Need help choosing the right specialist?</h2>
              <p>
                Contact our hospital team for information about services
                and appointments.
              </p>
            </div>

            <div className="services-cta-actions">
              <Link to="/contact" className="services-cta-button">
                Contact Us <span>→</span>
              </Link>

              <Link to="/doctors" className="services-doctors-link">
                Meet Our Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
