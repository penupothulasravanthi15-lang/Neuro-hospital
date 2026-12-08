
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Doctors.css";

const doctors = [
  {
    id: 1,
    name: "Dr. S. Surya Prakash",
    role: "Neurology Specialist",
    qualification: "MS (Neuro)",
    image: "/doctors/ayuv-sir.jpg",
    description:
      "Dedicated to neurological evaluation, treatment planning and compassionate patient care.",
    experience: "Experienced Specialist",
    achievement: "100+",
    achievementLabel: "Procedures*",
  },
  {
    id: 2,
    name: "Dr. Ayuv Female Doctor",
    role: "Specialist Doctor",
    qualification: "Qualifications to be confirmed",
    image: "/doctors/ayuv-mam.jpg",
    description:
      "Committed to attentive consultations, personalized care and patient well-being.",
    experience: "Patient-Focused Care",
    achievement: "Expert",
    achievementLabel: "Medical Care",
  },
];

const typingMessages = [
  "Experienced doctors. Compassionate care.",
  "Specialist attention for every patient.",
  "Your health and well-being matter to us.",
];

const appointmentTimes = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function useTypingAnimation(messages) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentMessage = messages[messageIndex];
    let delay = deleting ? 28 : 65;

    if (!deleting && visibleText === currentMessage) {
      delay = 1800;
    }

    if (deleting && visibleText === "") {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (visibleText === currentMessage) {
          setDeleting(true);
        } else {
          setVisibleText(
            currentMessage.slice(0, visibleText.length + 1)
          );
        }
      } else if (visibleText.length > 0) {
        setVisibleText(visibleText.slice(0, -1));
      } else {
        setDeleting(false);
        setMessageIndex((previous) => (previous + 1) % messages.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [visibleText, deleting, messageIndex, messages]);

  return visibleText;
}

function Doctors() {
  const animatedText = useTypingAnimation(typingMessages);

  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  function openBooking(doctor) {
    setBookingDoctor(doctor);
    setSelectedDate("");
    setSelectedTime("");
    setBookingConfirmed(false);
    setConfirmedBooking(null);
  }

  function closeBooking() {
    setBookingDoctor(null);
    setSelectedDate("");
    setSelectedTime("");
    setBookingConfirmed(false);
    setConfirmedBooking(null);
  }

  function confirmBooking(event) {
    event.preventDefault();

    if (!bookingDoctor || !selectedDate || !selectedTime) {
      return;
    }

    setConfirmedBooking({
      doctorName: bookingDoctor.name,
      date: new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      ),
      time: selectedTime,
    });

    setBookingConfirmed(true);
  }

  return (
    <main className="ayuv-doctors-page">
      {/* HERO SECTION */}
      <section className="doctors-hero">
        <img
          className="doctors-hero-image"
          src="/hospital/ayuv-about-hero-page.jpg"
          alt="Ayuv Neuro and Multi Speciality Hospital"
        />

        <div className="doctors-hero-overlay" />

        <div className="doctors-hero-content">
          <span className="doctors-eyebrow">
            AYUV NEURO & MULTI SPECIALITY HOSPITAL
          </span>

          <h1>
            Meet Our <strong>Expert Doctors</strong>
          </h1>

          <p>
            Experienced medical professionals committed to
            personalized attention, neurological care and
            your well-being.
          </p>

          <div className="doctors-hero-actions">
            <a href="#our-doctors" className="doctors-primary-btn">
              Meet Our Doctors →
            </a>

            <button
              type="button"
              className="doctors-outline-btn"
              onClick={() => openBooking(doctors[0])}
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="doctors-hero-tag">
          <span>CARE</span>
          <span>COMPASSION</span>
          <span>COMMITMENT</span>
        </div>
      </section>

      {/* INTRODUCTION AND TYPING ANIMATION */}
      <section className="doctors-intro">
        <div className="doctors-intro-inner">
          <span className="doctors-section-label">
            YOUR HEALTH, OUR PRIORITY
          </span>

          <h2>
            Expertise You Can Trust,
            <strong> Care You Deserve</strong>
          </h2>

          <div className="doctors-typing-line" aria-live="polite">
            <span>{animatedText}</span>
            <span className="doctors-cursor" aria-hidden="true">
              |
            </span>
          </div>

          <p>
            At Ayuv Neuro & Multi Speciality Hospital, we believe
            that quality healthcare begins with listening,
            understanding and treating every patient with respect.
            Get to know our medical team and their approach to care.
          </p>
        </div>
      </section>

      {/* DOCTOR PROFILES */}
      <section className="doctors-profiles" id="our-doctors">
        <div className="doctors-container">
          <div className="doctors-section-heading">
            <span className="doctors-section-label">
              OUR MEDICAL TEAM
            </span>

            <h2>
              Meet the People
              <strong> Behind Your Care</strong>
            </h2>

            <p>
              Learn about our doctors, their areas of expertise
              and their commitment to patient care.
            </p>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor, index) => (
              <article
                className="doctor-card"
                key={doctor.id}
                style={{ "--doctor-delay": `${index * 150}ms` }}
              >
                <div className="doctor-photo">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                  />

                  <span className="doctor-photo-badge">
                    AYUV MEDICAL TEAM
                  </span>
                </div>

                <div className="doctor-card-content">
                  <span className="doctor-specialty">
                    {doctor.role}
                  </span>

                  <h3>{doctor.name}</h3>

                  <p className="doctor-qualification">
                    {doctor.qualification}
                  </p>

                  <p className="doctor-description">
                    {doctor.description}
                  </p>

                  <div className="doctor-highlights">
                    <div>
                      <span className="doctor-highlight-icon">✦</span>
                      <span>{doctor.experience}</span>
                    </div>

                    <div>
                      <span className="doctor-highlight-icon">✚</span>
                      <span>
                        {doctor.achievement} {doctor.achievementLabel}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="doctor-appointment-btn"
                    onClick={() => openBooking(doctor)}
                  >
                    Book an Appointment <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="doctors-disclaimer">
            *Please verify the doctors' qualifications and procedure
            counts before publishing these details.
          </p>
        </div>
      </section>

      {/* CARE PHILOSOPHY */}
      <section className="doctors-care-section">
        <div className="doctors-care-content">
          <span className="doctors-section-label">
            THE AYUV APPROACH
          </span>

          <h2>
            Medical Expertise With
            <strong> A Human Touch</strong>
          </h2>

          <p>
            Every patient deserves clear communication, respectful
            treatment and an individual approach. Our goal is to help
            patients and their families feel informed and supported
            throughout their care journey.
          </p>

          <div className="doctors-care-points">
            <div>
              <span>01</span>
              <p>
                <strong>Patient-Centered Care</strong>
                Care that respects individual needs and concerns.
              </p>
            </div>

            <div>
              <span>02</span>
              <p>
                <strong>Clear Communication</strong>
                Helping patients understand their consultation and
                next steps.
              </p>
            </div>

            <div>
              <span>03</span>
              <p>
                <strong>Compassionate Support</strong>
                Treating patients and families with dignity and respect.
              </p>
            </div>
          </div>

          <Link to="/about" className="doctors-about-btn">
            Discover Ayuv Hospital →
          </Link>
        </div>

        <div className="doctors-care-image">
          <img
            src="/hospital/ayuv-about-hero-page.jpg"
            alt="Ayuv Neuro Hospital"
            loading="lazy"
          />

          <div className="doctors-care-image-caption">
            <span>AYUV</span>
            <p>Healing lives with expertise, compassion and trust.</p>
          </div>
        </div>
      </section>

      {/* APPOINTMENT CALL TO ACTION */}
      <section className="doctors-bottom-cta">
        <div>
          <span>WE ARE HERE TO HELP</span>
          <h2>Looking for a Doctor Consultation?</h2>
          <p>
            Contact Ayuv Hospital to enquire about doctors and
            appointment timings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openBooking(doctors[0])}
        >
          Request an Appointment →
        </button>
      </section>

      {/* APPOINTMENT MODAL */}
      {bookingDoctor && (
        <div
          className="doctor-booking-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBooking();
            }
          }}
        >
          <section
            className="doctor-booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="doctor-booking-title"
          >
            <button
              type="button"
              className="doctor-booking-close"
              onClick={closeBooking}
              aria-label="Close appointment booking"
            >
              ×
            </button>

            {!bookingConfirmed ? (
              <>
                <span className="doctor-booking-kicker">
                  AYUV APPOINTMENTS
                </span>

                <h2 id="doctor-booking-title">
                  Book Your Consultation
                </h2>

                <p className="doctor-booking-subtitle">
                  Choose your preferred appointment date and time.
                </p>

                <div className="doctor-booking-selected-doctor">
                  <span className="doctor-booking-doctor-icon">✚</span>
                  <div>
                    <small>APPOINTMENT WITH</small>
                    <strong>{bookingDoctor.name}</strong>
                    <span>{bookingDoctor.role}</span>
                  </div>
                </div>

                <form onSubmit={confirmBooking}>
                  <label
                    className="doctor-booking-label"
                    htmlFor="doctor-booking-date"
                  >
                    Select appointment date
                  </label>

                  <input
                    id="doctor-booking-date"
                    className="doctor-booking-date"
                    type="date"
                    min={getTodayDate()}
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.target.value)}
                    required
                  />

                  <div className="doctor-booking-time-heading">
                    <span className="doctor-booking-label">
                      Choose a time
                    </span>
                    <small>Sample appointment slots</small>
                  </div>

                  <div className="doctor-booking-time-grid">
                    {appointmentTimes.map((time) => (
                      <button
                        type="button"
                        key={time}
                        className={`doctor-time-slot ${
                          selectedTime === time ? "selected" : ""
                        }`}
                        aria-pressed={selectedTime === time}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>

                  <p className="doctor-booking-note">
                    These are sample times for the frontend demo. They
                    are not connected to the hospital's live schedule.
                  </p>

                  <button
                    type="submit"
                    className="doctor-confirm-booking-btn"
                    disabled={!selectedDate || !selectedTime}
                  >
                    Confirm Appointment <span>→</span>
                  </button>
                </form>
              </>
            ) : (
              <div
                className="doctor-booking-success"
                role="status"
                aria-live="polite"
              >
                <div className="doctor-success-check-wrap">
                  <svg
                    className="doctor-success-check"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <circle
                      className="doctor-success-circle"
                      cx="32"
                      cy="32"
                      r="29"
                    />
                    <path
                      className="doctor-success-tick"
                      d="M18 33 L27 42 L46 22"
                    />
                  </svg>
                </div>

                <span className="doctor-booking-kicker">
                  BOOKING CONFIRMED
                </span>

                <h2 id="doctor-booking-title">
                  Appointment Booked!
                </h2>

                <p className="doctor-booking-success-copy">
                  Your demo appointment details are ready.
                </p>

                <div className="doctor-confirmation-details">
                  <div>
                    <span>Doctor</span>
                    <strong>{confirmedBooking?.doctorName}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{confirmedBooking?.date}</strong>
                  </div>

                  <div>
                    <span>Time</span>
                    <strong>{confirmedBooking?.time}</strong>
                  </div>
                </div>

                <p className="doctor-booking-note">
                  This is a frontend confirmation only. No real
                  appointment has been sent to the hospital.
                </p>

                <button
                  type="button"
                  className="doctor-confirm-booking-btn"
                  onClick={closeBooking}
                >
                  Done <span>✓</span>
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default Doctors;
