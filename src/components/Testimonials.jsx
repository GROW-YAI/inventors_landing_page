import React from 'react'

function Testimonials() {
  const testimonials = [
    {
      text: "The modular design makes repairs easy even without technical expertise. Our yields have increased by 40% since adopting this system.",
      initials: "K.M",
      role: "Local Farmer, Bonte"
    },
    {
      text: "The solar-powered irrigation system works well and saves money. It uses sunlight, gives steady water to my crops, and helps my farm grow better.",
      initials: "A.B",
      role: "Farm Manager, Techiman"
    },
    {
      text: "The solar-powered system has reduced our energy costs significantly. Now we can irrigate day and night without worrying about fuel.",
      initials: "J.O",
      role: "Farm Manager, Techiman"
    }
  ]

  return (
    <section id="Testimonial" className="testimonials-section">
      <div className="section-header">
        <h2 className="section-subtitle">Community Voices</h2>
        <h1 className="section-title">Farmer Testimonials</h1>
        <div className="title-underline"></div>
      </div>

      <div className="testimonials-carousel">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-item">
            <div className="testimonial-content">
              <div className="quote-mark">
                <i className="fas fa-quote-left"></i>
              </div>
              <p className="testimonial-text">
                "{testimonial.text}"
              </p>
              <div className="title-underlines"></div>
              <div className="author-info">
                {/* <img src="/src/assets/images/usd.png" alt={testimonial.initials} className="author-image" /> */}
                <div className="author-details">
                  <h3>{testimonial.initials}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials