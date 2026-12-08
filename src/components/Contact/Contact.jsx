
import "./Contact.css";

const hospitalMapUrl =
  "https://www.google.com/maps/place/Aayuv+Neuro+%26+Multi+Speciality+Hospital/@17.0119396,81.782767,18z/data=!3m1!4b1!4m6!3m5!1s0x3a37a3cc55a3266f:0xa9ab2fb0a4aa58dd!8m2!3d17.0119376!4d81.7837676!16s%2Fg%2F11qs8sdx89";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=17.0119376,81.7837676";

const embeddedMapUrl =
  "https://maps.google.com/maps?q=17.0119376,81.7837676&z=16&output=embed";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <span>CONTACT US</span>
          <h2>
            We're Here to <strong>Help You</strong>
          </h2>
          <p>
            Have a question or need assistance? Get in touch with
            Ayuv Neuro &amp; Multi Speciality Hospital. We are here
            to help you and your family.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Information Cards */}
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div className="contact-card-content">
                <h3>Hospital Address</h3>
                <p>
                  Aayuv Neuro &amp; Multi Speciality Hospital
                </p>
                <a
                  href={hospitalMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-text-link"
                >
                  View Hospital Location →
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <div className="contact-card-content">
                <h3>Phone Number</h3>
                <p>Contact our hospital team for appointments.</p>
                <a
                  href="tel:+918832477666"
                  className="contact-text-link"
                >
                  +91 88324 77666
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <div className="contact-card-content">
                <h3>Email Address</h3>
                <a
                  href="mailto:contact@aayuv.in"
                  className="contact-text-link"
                >
                  contact@aayuv.in
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">🕐</div>
              <div className="contact-card-content">
                <h3>Working Hours</h3>
                <p>Monday - Saturday</p>
                <p>9:00 AM - 8:00 PM</p>
                <strong>Emergency: 24/7</strong>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="map-container">
            <div className="map-top">
              <div>
                <span className="map-label">OUR LOCATION</span>
                <h3>Find Ayuv Hospital</h3>
                <p>
                  Visit us for neurological care and specialist
                  consultations.
                </p>
              </div>
              <span className="map-pin-icon">📍</span>
            </div>

            <div className="map-frame">
              <iframe
                title="Ayuv Neuro and Multi Speciality Hospital Location"
                src={embeddedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="map-bottom">
              <div className="map-bottom-text">
                <h4>Ayuv Neuro &amp; Multi Speciality Hospital</h4>
                <p>Open our location in Google Maps</p>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-button"
              >
                Get Directions <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="contact-location-banner">
          <div>
            <span>WE'RE HERE FOR YOU</span>
            <h3>Your Health Deserves Expert Care</h3>
            <p>
              Plan your visit to Ayuv Neuro &amp; Multi Speciality
              Hospital.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="location-banner-button"
          >
            Navigate to Hospital →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
