import React from 'react'

function Innovation() {
  return (
    <section id="Innovation" className="innovation-section" aria-label="Water Pump Innovation">
      <div className="innovation-container">
        <div className="innovation-content">
          <header className="innovation-header">
            <span className="section-subtitles">Sustainable Irrigation Technology</span>
            <h2 className="section-titles">Revolutionizing Water Management</h2>
          </header>

          <div className="innovation-details">
            <div className="innovation-text">
              <p className="lead-texts">
                Addressing the dual crises of water scarcity and inefficient irrigation, our solar-powered system redefines sustainable farming. Engineered with 85% repurposed materials and precision water distribution, we deliver a cost-effective solution that boosts yields while conserving vital resources.
              </p>

              <div className="innovation-highlights">
                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-recycle"></i>
                  </div>
                  <div className="highlight-content">
                    <h3>Circular Economy Design</h3>
                    <p>Built from 85% reclaimed components, reducing manufacturing waste by 40% while maintaining industrial-grade durability</p>
                  </div>
                </div>

                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-tint"></i>
                  </div>
                  <div className="highlight-content">
                    <h3>Smart Water Optimization</h3>
                    <p>Proprietary flow technology achieves 92% distribution efficiency, eliminating runoff and over-watering</p>
                  </div>
                </div>
              </div>

              <div className="technical-specs">
                <h3>Performance Advantages</h3>
                <ul className="spec-list">
                  <li><strong>25%</strong> Higher crop yields</li>
                  <li><strong>50W</strong> Off-grid solar operation</li>
                  <li><strong>1,500L</strong> Daily water capacity</li>
                  <li><strong>Zero</strong> Fuel costs</li>
                </ul>
              </div>
            </div>

            <div className="innovation-visual">
              <figure className="system-diagram">
                <img src="/src/assets/images/irrigation1.jpg" alt="Water pump system diagram" loading="lazy" />
              </figure>
              <div className="impact-stats">
                <div className="impact-card" style={{ backgroundColor: 'var(--green-primary)' }}>
                  <span className="stat-value">650+</span>
                  <span className="stat-label">Farms Empowered</span>
                </div>
                <div className="impact-card" style={{ backgroundColor: 'var(--green-primary)' }}>
                  <span className="stat-value">40%</span>
                  <span className="stat-label">Water Saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Innovation