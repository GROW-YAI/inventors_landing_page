import React from 'react'

function Contact() {
  return (
    <section id="Contact" className="contact-section">
      <div className="contact-container">
        {/* Section Header */}
        <div className="section-headers">
          <h2 className="section-subtitle">Get in Touch</h2>
          <h1 className="section-title">Contact Us</h1>
          <div className="title-underline"></div>
        </div>

        {/* Contact Content */}
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form">
            <form action="https://formspree.io/f/mblgjezp" method="POST">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Full name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Message"></textarea>
              </div>
              <button type="submit" className="cta-button">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h3>Phone</h3>
                  <p>+233 55 123 4567</p>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h3>Email</h3>
                  <p>exhibitamoah@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <a href="https://maps.app.goo.gl/NkQ5TsDsgbMEQqGQ7">
                  <i className="fas fa-map-marker-alt"></i>
                </a>
                <div>
                  <h3>Location</h3>
                  <p>123 Agro Street<br />Bonte, Ghana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact