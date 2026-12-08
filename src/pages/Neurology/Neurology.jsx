import "./Neurology.css";

function Neurology() {
  const conditions = [
    {
      icon: "🧠",
      title: "Headache & Migraine",
      description:
        "Comprehensive evaluation and treatment for migraine, chronic headaches and recurring head pain.",
    },
    {
      icon: "⚡",
      title: "Epilepsy & Seizures",
      description:
        "Diagnosis and long-term management of epilepsy and different types of seizure disorders.",
    },
    {
      icon: "🩸",
      title: "Stroke",
      description:
        "Specialized neurological assessment, stroke management and rehabilitation support.",
    },
    {
      icon: "🧍",
      title: "Parkinson's Disease",
      description:
        "Personalized care to help manage movement symptoms and improve quality of life.",
    },
    {
      icon: "🌀",
      title: "Vertigo & Dizziness",
      description:
        "Evaluation and treatment for dizziness, balance problems and vertigo.",
    },
    {
      icon: "💪",
      title: "Neuropathy",
      description:
        "Diagnosis and management of nerve conditions that cause pain, weakness or numbness.",
    },
  ];

  return (
    <div className="neurology-page">

      {/* Header */}
      <section className="neurology-header">
        <div className="neurology-header-content">

          <span>NEUROLOGY</span>

          <h1>
            Specialized Care for Your
            <strong> Brain & Nervous System</strong>
          </h1>

          <p>
            Our neurology team provides specialized evaluation,
            diagnosis and treatment for a wide range of neurological
            conditions.
          </p>

        </div>
      </section>

      {/* Introduction */}
      <section className="neurology-intro">

        <div className="neurology-intro-container">

          <div className="neurology-intro-image">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
              alt="Neurology Care"
            />
          </div>

          <div className="neurology-intro-content">

            <span>OUR SPECIALTY</span>

            <h2>
              Complete Neurological
              <strong> Care Under One Roof</strong>
            </h2>

            <p>
              Neurology focuses on conditions affecting the brain,
              spinal cord, nerves and muscles. Our specialists use
              detailed clinical evaluation and modern diagnostic
              approaches to understand each patient's condition.
            </p>

            <p>
              We create individualized treatment plans designed
              around each patient's symptoms, diagnosis and
              healthcare needs.
            </p>

            <div className="neurology-points">

              <div>
                <span>✓</span>
                <p>Detailed neurological evaluation</p>
              </div>

              <div>
                <span>✓</span>
                <p>Modern diagnostic support</p>
              </div>

              <div>
                <span>✓</span>
                <p>Personalized treatment plans</p>
              </div>

              <div>
                <span>✓</span>
                <p>Continuous patient support</p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Conditions */}
      <section className="conditions-section">

        <div className="conditions-container">

          <div className="conditions-heading">

            <span>CONDITIONS WE TREAT</span>

            <h2>
              Neurological Conditions
              <strong> We Care For</strong>
            </h2>

            <p>
              Our specialists provide care for a broad range of
              neurological conditions and symptoms.
            </p>

          </div>

          <div className="conditions-grid">

            {conditions.map((condition, index) => (
              <div
                className="condition-card"
                key={index}
              >

                <div className="condition-icon">
                  {condition.icon}
                </div>

                <h3>{condition.title}</h3>

                <p>{condition.description}</p>

                <a href="/appointment">
                  Book Consultation →
                </a>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="neurology-cta">

        <div className="neurology-cta-content">

          <span>NEED NEUROLOGICAL CARE?</span>

          <h2>
            Talk to Our Neurology
            <strong> Specialists</strong>
          </h2>

          <p>
            Schedule an appointment to discuss your symptoms
            and healthcare needs with our specialist team.
          </p>

          <a href="/appointment">
            Book an Appointment →
          </a>

        </div>

      </section>

    </div>
  );
}

export default Neurology;