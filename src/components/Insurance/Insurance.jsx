import "./Insurance.css";

function Insurance() {
  const logos = [
    {
      image: "/insurance/gail.jpg",
      name: "GAIL",
    },
    {
      image: "/insurance/esic.jpg",
      name: "ESIC",
    },
    {
      image: "/insurance/insurance_scheme.jpg",
      name: "Insurance",
    },
    {
      image: "/insurance/indian_railways.jpg",
      name: "Indian Railways",
    },
    {
      image: "/insurance/andhra_pradesh_govt.jpg",
      name: "Government of Andhra Pradesh",
    },
    {
      image: "/insurance/ongc.jpg",
      name: "ONGC",
    },
    {
      image: "/insurance/epfo.jpg",
      name: "EPFO",
    },
    {
      image: "/insurance/ap_schemes.jpg",
      name: "AP Scheme",
    },
    {
      image: "/insurance/apepdcl.jpg",
      name: "APEPDCL",
    },
  ];

  return (
    <section className="insurance-section">

      {/* Heading */}

      <div className="insurance-heading">

        <span>
          INSURANCE
        </span>

        <h2>
          TPA & Insurance
        </h2>

      </div>


      {/* Logo Slider */}

      <div className="insurance-slider">

        <div className="insurance-track">

          {/* First set */}

          {logos.map((logo, index) => (
            <div
              className="insurance-logo"
              key={`first-${index}`}
            >
              <img
                src={logo.image}
                alt={logo.name}
              />
            </div>
          ))}


          {/* Duplicate set
              This creates the continuous
              infinite scrolling effect.
          */}

          {logos.map((logo, index) => (
            <div
              className="insurance-logo"
              key={`second-${index}`}
            >
              <img
                src={logo.image}
                alt={logo.name}
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Insurance;