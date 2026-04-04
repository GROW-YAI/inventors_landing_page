import React, { useState, useEffect } from 'react'

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const quickLinks = [
    { name: 'Innovation', href: '#Innovation' },
    { name: 'Features', href: '#Features' },
    { name: 'About', href: '#About' },
    { name: 'Testimonials', href: '#Testimonial' },
    { name: 'Contact', href: '#Contact' }
  ]

  const socialLinks = [
    { icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/profile.php?id=61573895000833', label: 'Facebook' },
    { icon: 'fab fa-instagram', href: 'https://www.instagram.com/v.amoah.ent/', label: 'Instagram' }
  ]

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Company Info Column */}
          <div className="footer-column">
            <div className="footer-logo-section">
              <a href="#" className="footer-logo">
                <span className="logo-icon">
                  <img src="/src/assets/images/watering-a-plant (1).png" alt="EA-SOLAR Logo" width="30px" />
                </span>
                <span className="logo-text">EA-SOLAR</span>
              </a>
              <p className="company-description">
                Revolutionizing agricultural irrigation with sustainable, solar-powered solutions for farmers across Ghana.
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-column">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours Column */}
          <div className="footer-column">
            <div className="business-hours">
              <h4>Business Hours</h4>
              <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
              <p>Sat: 9:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright-section">
              <p className="copyright">&copy; 2024 EA-SOLAR. All rights reserved.</p>
            </div>
            
            <div className="social-section">
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href} 
                    className="social-link" 
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button 
        className={`back-to-top ${showBackToTop ? 'show' : ''}`}
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </footer>
  )
}

export default Footer