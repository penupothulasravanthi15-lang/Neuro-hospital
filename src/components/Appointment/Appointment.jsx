
import "./Appointment.css";

function Appointment() {
  return (
    <section className="appointment-section" id="appointment">
      <div className="appointment-container">

        {/* Left Content */}
        <div className="appointment-content">
          <span className="appointment-small-title">
            BOOK AN APPOINTMENT
          </span>

          <h2>
            Get Expert Neurology
            <span>Care Today</span>
          </h2>

          <p>
            Schedule an appointment with our experienced neurological
            specialists. Fill out the form and our team will contact
            you to confirm your appointment.
          </p>

          <a
            href="tel:+918832477666"
            className="emergency-card"
          >
            <div className="emergency-icon">📞</div>

            <div>
              <span>24/7 Emergency Helpline</span>
              <strong>+91 88324 77666</strong>
            </div>
          </a>

          <div className="appointment-points">
            <div>
              <span>✓</span>
              <p>Experienced Neurology Specialists</p>
            </div>

            <div>
              <span>✓</span>
              <p>Advanced Diagnostic Facilities</p>
            </div>

            <div>
              <span>✓</span>
              <p>Personalized Patient Care</p>
            </div>
          </div>
        </div>

        {/* Appointment Form */}
        <div className="appointment-form-card">
          <h3>Book Your Appointment</h3>
          <p className="appointment-form-description">
            Complete the form and our team will contact you.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert(
                "Thank you! Your form is ready. Please connect it to your hospital booking system to submit appointments."
              );
            }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="patient-name">Patient Name</label>
                <input
                  id="patient-name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="patient-phone">Phone Number</label>
                <input
                  id="patient-phone"
                  type="tel"
                  placeholder="Enter phone number"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="department">Department</label>
                <select id="department" defaultValue="" required>
                  <option value="" disabled>
                    Select Department
                  </option>
                  <option>Neurology</option>
                  <option>Neurosurgery</option>
                  <option>Stroke Care</option>
                  <option>Epilepsy Care</option>
                  <option>Headache &amp; Migraine</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="doctor">Doctor</label>
                <select id="doctor" defaultValue="" required>
                  <option value="" disabled>
                    Select Doctor
                  </option>
                  <option>Dr. Anil Kumar</option>
                  <option>Dr. Priya Sharma</option>
                  <option>Dr. Rahul Verma</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="appointment-date">
                  Appointment Date
                </label>
                <input
                  id="appointment-date"
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="appointment-time">
                  Preferred Time
                </label>
                <select
                  id="appointment-time"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select Time
                  </option>
                  <option>09:00 AM - 10:00 AM</option>
                  <option>10:00 AM - 11:00 AM</option>
                  <option>11:00 AM - 12:00 PM</option>
                  <option>02:00 PM - 03:00 PM</option>
                  <option>04:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="appointment-message">Message</label>
              <textarea
                id="appointment-message"
                rows="3"
                placeholder="Tell us about your concern..."
              />
            </div>

            <button type="submit" className="appointment-submit">
              Book Appointment <span>→</span>
            </button>
          </form>

          <p className="appointment-privacy-note">
            Your information should be handled securely by the hospital.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Appointment;
