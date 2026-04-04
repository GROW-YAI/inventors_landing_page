import React from 'react'

function About() {
  return (
    <section id="About" className="about-innovator">
      {/* Header Section */}
      <div className="section-header">
        <h2 className="section-subtitle">Meet the Innovator</h2>
        <h1 className="section-title">Driving Agricultural Change</h1>
        <div className="title-underline"></div>
      </div>

      <div className="innovator-container">
        {/* Image Container */}
        <div className="innovator-image">
          <img src="/src/assets/images/WhatsApp Image 2025-03-09 at 18.04.24_ac578343.jpg" alt="Amoah Victor - Irrigation Innovator" />
        </div>

        {/* Text Content Container */}
        <div className="innovator-content">
          <h2 className="name-title">Amoah Victor</h2>
          <div className="location">
            <i className="fas fa-map-marker-alt"></i>
            Bonte, Ghana
          </div>

          <div className="innovator-details">
            <p className="lead-text">
              Growing up in Bonte's agricultural community, I witnessed firsthand the struggles farmers face
              during dry seasons. This inspired me to dedicate my life to developing sustainable irrigation
              solutions.
            </p>

            <div className="key-principles">
              <h3>Design Philosophy</h3>
              <div className="title-under"></div>
              <ul className="principles-list">
                <li>
                  <i className="fas fa-check"></i>
                  Localized solutions for Ghana's climate
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  80% recycled materials in every machine
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  Farmer-friendly maintenance design
                </li>
              </ul>
            </div>

            <blockquote className="mission-statement">
              "My drive comes from seeing farmers harvest during harmattan seasons -
              knowing families thrive because fields remain productive."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About