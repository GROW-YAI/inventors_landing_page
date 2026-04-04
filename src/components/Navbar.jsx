import React, { useState, useEffect } from 'react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('Home')

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Innovation', href: '#Innovation' },
    { name: 'Features', href: '#Features' },
    { name: 'About', href: '#About' },
    { name: 'Testimonial', href: '#Testimonial' },
    { name: 'Contact', href: '#Contact', isCta: true }
  ]

  useEffect(() => {
    const sections = document.querySelectorAll('section')
    
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id')
          if (id) {
            setActiveSection(id)
          } else {
            setActiveSection('Home')
          }
        }
      })
    }, observerOptions)

    sections.forEach(section => observer.observe(section))

    // Close menu when clicking outside on mobile
    const handleClickOutside = (e) => {
      if (window.innerWidth <= 768 && 
          !e.target.closest('.navbar') && 
          isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)

    return () => {
      sections.forEach(section => observer.unobserve(section))
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isMenuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href === '#' ? '.hero' : href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
    
    // Close mobile menu after click
    if (window.innerWidth <= 768) {
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className="navbar">
      <div className="container">
        <a href="index.html" className="logo">
          <span className="logo-icon">
            <img src="/src/assets/images/watering-a-plant.png" alt="logo" width="50px" />
          </span>
          <span className="logo-texts">EA-SOLAR</span>
        </a>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
          {navItems.map((item) => (
            <li key={item.name} className="nav-item">
              <a 
                href={item.href} 
                className={`nav-link ${activeSection === (item.href === '#' ? 'Home' : item.href.slice(1)) ? 'active' : ''} ${item.isCta ? 'cta' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="hamburger-box">
            <span className="hamburger-inner"></span>
          </span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar