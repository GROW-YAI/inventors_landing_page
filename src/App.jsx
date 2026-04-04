import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Innovation from './components/Innovation';
import Features from './components/Features';
import AboutInnovator from './components/AboutInnovator';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BoafoWidgetInitializer from './components/BoafoWidgetInitializer';

function App() {
  return (
    <div className="app">
      <BoafoWidgetInitializer />
      <Navbar />
      <Hero />
      <Innovation />
      <Features />
      <AboutInnovator />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;