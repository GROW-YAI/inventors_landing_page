import React from 'react'

function Features() {
  const features = [
    {
      icon: 'fas fa-recycle',
      title: 'Industrial-Grade Durability',
      description: 'Weather-resistant construction using premium recycled alloys with UV protection coating',
      tag: 'Eco-friendly'
    },
    {
      icon: 'fas fa-tint',
      title: 'Water Efficiency',
      description: '50% less water usage than traditional methods',
      tag: '1500L/hour'
    },
    {
      icon: 'fas fa-cogs',
      title: 'Modular Maintenance System',
      description: 'Quick-swap components and self-diagnostic interface minimize downtime',
      tag: '5-Year Warranty'
    }
  ]

  return (
    <section id="Features" className="features-section">
      <div className="features-container">
        {/* Main Section Header */}
        <div className="section-header">
          <h2 className="section-subtitle">Technology Breakdown</h2>
          <h1 className="section-title">Innovative Irrigation System</h1>
          <p className="features-description">
            Precision-engineered irrigation system combining sustainable materials with smart water management
            for optimal agricultural productivity in all seasons.
          </p>
          <div className="title-underline"></div>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-tag">{feature.tag}</span>
            </div>
          ))}
        </div>

        {/* How It Works Video Section */}
        {/* <div id="video" className="operation-section">
          <div className="operation-header">
            <h3 className="operation-title">System Demonstration</h3>
            <p className="operation-subtitle">See our solution in action</p>
          </div>

          <div className="video-container">
            <div className="video-wrapper">
              <video className="operation-video" controls poster="video-poster.jpg">
                <source src="system-demo.mp4" type="video/mp4">
                Your browser does not support the video tag.
              </source>
              </video>
              <div className="video-overlay">
                <i className="fas fa-play"></i>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default Features