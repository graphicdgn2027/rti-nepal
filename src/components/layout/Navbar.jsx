import React, { useState } from 'react';
import { navLinks } from '../../data/navigation';
import { Button } from '../ui/Button';

export function Navbar({ activeSection, isScrolled }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={`header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="nav shell">
        <a href="#home" aria-label="Reliance Trade International home" className="brand">
          <img src="/assets/R-Logo.png" alt="Reliance Trade International Pvt. Ltd." />
        </a>

        <button
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="menu"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
        </button>

        <nav id="menu" className={isOpen ? 'open' : ''} aria-label="Main navigation">
          {navLinks.map(link => {
            const isActive =
              activeSection === link.href.slice(1) ||
              (activeSection === 'about' && link.href === '#about') ||
              (activeSection === 'products' && link.href === '#products') ||
              (activeSection === 'contact' && link.href === '#/contact-us') ||
              (activeSection === 'partnership' && link.href === '#partnership');

            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            );
          })}

          <Button variant="nav-cta" href="#/contact-us" onClick={() => setIsOpen(false)}>
            Get in Touch
          </Button>
        </nav>
      </div>
    </header>
  );
}
