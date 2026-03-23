import React, { useState, useEffect, useRef } from 'react'

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const intervalRef = useRef(null)
  
  const slides = [
    {
      image: '/src/assets/images/herbert-goetsch-woy8U7SnWCo-unsplash.jpg',
      alt: 'Agricultural landscape'
    },
    {
      image: '/src/assets/images/igor-omilaev-1oNzfgnnNkA-unsplash.jpg',
      alt: 'Technology innovation'
    },
    {
      image: '/src/assets/images/rebekah-hansen-aTTQcOq1CSU-unsplash.jpg',
      alt: 'Sustainable farming'
    }
  ]

  const startSlider = () => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
  }

  const stopSlider = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  useEffect(() => {
    startSlider()
    return () => stopSlider()
  }, [])

  const goToSlide = (index) => {
    stopSlider()
    setCurrentSlide(index)
    startSlider()
  }

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `linear-gradient(rgba(46, 94, 78, 0.7), rgba(46, 94, 78, 0.9)), url('${slide.image}')`
            }}
          />
        ))}
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Revolutionizing <span className="highlight">Agricultural</span> Irrigation
          </h1>
          <p className="hero-subtitle">
            Empowering farmers with eco-friendly water management systems that increase yields while conserving vital resources.
          </p>
          <a href="#video" className="hero-cta">
            Explore Our Technology <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
      
      <div className="slider-dots">
        {slides.map((_, index) => (
          <div 
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero