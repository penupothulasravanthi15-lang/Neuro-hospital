import "./Features.css";

function Features() {
  const features = [
    {
      icon: "🕐",
      title: "24/7 Emergency Care",
      description:
        "Round-the-clock neurological emergency services for patients who need immediate care.",
    },
    {
      icon: "🧠",
      title: "Expert Neurologists",
      description:
        "Experienced neurological specialists providing diagnosis and personalized treatment.",
    },
    {
      icon: "🔬",
      title: "Advanced Technology",
      description:
        "Modern diagnostic equipment and advanced medical technology for accurate care.",
    },
    {
      icon: "❤️",
      title: "Patient-Centered Care",
      description:
        "Compassionate and personalized healthcare focused on every patient's needs.",
    },
  ];

  return (
    <section className="features-section">

      <div className="features-container">

        {/* Section Heading */}

        <div className="features-heading">

          <span>WHY CHOOSE US</span>

          <h2>
            Trusted Care for Your
            <strong> Neurological Health</strong>
          </h2>

          <p>
            We combine medical expertise, modern technology, and
            compassionate care to provide a better healthcare experience.
          </p>

        </div>


        {/* Feature Cards */}

        <div className="features-grid">

          {features.map((feature, index) => (

            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;