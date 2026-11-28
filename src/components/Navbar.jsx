import React, { useState, useEffect } from 'react';
import { resort, navigation } from '../data/resortData.js';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="site-header">

      <div className="top-bar">
        <div className="top-bar-inner">

          <span className="resort-location">
            Yercaud, Tamil Nadu
          </span>

          <div className="top-contact">

            <a href={`tel:${resort.phone.replace(/\s/g, '')}`}>
              {resort.phone}
            </a>

            <span className="contact-separator">|</span>

            <a href={`mailto:${resort.email}`}>
              {resort.email}
            </a>

          </div>
        </div>
      </div>

      <div className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>

        <div className="navbar-inner">

          <a href="/" className="navbar-logo">

            <img
              src="/logos/logo.png"
              alt="DNC Shevaroys Resorts & Spa"
            />

          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            id="main-navigation"
            className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
            aria-label="Main navigation"
          >

            {navigation.map((item) => (

              <a
                key={item.label}
                href={item.path}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={
                  !item.external &&
                  window.location.pathname === item.path
                    ? 'nav-active'
                    : ''
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>

            ))}

            <a
              href="/#booking"
              className="nav-book-button"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </a>

          </nav>

        </div>
      </div>

    </header>
  );
}

export default Navbar;
