import "./WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      icon: "🩺",
      title: "Experienced Medical Team",
      description:
        "Meet our medical team and explore the care options available for your healthcare needs.",
    },
    {
      icon: "🧠",
      title: "Neurology-Focused Care",
      description:
        "Explore neurological consultation and care for brain and nervous system conditions.",
    },
    {
      icon: "🏥",
      title: "Patient-Centered Approach",
      description:
        "We aim to make your hospital visit informative, comfortable, and supportive.",
    },
    {
      icon: "📅",
      title: "Easy Appointment Requests",
      description:
        "Send an appointment request and provide your preferred date and contact details.",
    },
  ];

  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        <div className="why-choose-heading">
          <span>WHY CHOOSE AYUV</span>
          <h2>
            Healthcare With
            <strong> Care and Compassion</strong>
          </h2>
          <p>
            Discover our approach to neurological and
            multispeciality healthcare.
          </p>
        </div>

        <div className="why-choose-grid">
          {features.map((feature) => (
            <article className="why-choose-card" key={feature.title}>
              <div className="why-choose-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <a href="/about">
                Learn More <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;