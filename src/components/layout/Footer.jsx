import React from 'react';
import { footerSections } from '../../data/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/reliance-logo-white.png" alt="Reliance Trade International" />
            <p>
              A long-standing JB Group company connecting Nepal with trusted lubricants and energy solutions.
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            {footerSections.explore.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <h3>Connect</h3>
            {footerSections.connect.map((link, i) => (
              <a
                key={i}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <h3>Get in touch</h3>
            <a href={`mailto:${footerSections.contact.email}`}>{footerSections.contact.email}</a>
            <a href={`tel:${footerSections.contact.phone.replace(/\s+/g, '')}`}>
              {footerSections.contact.phone}
            </a>
            <p>
              {footerSections.contact.address[0]}
              <br />
              {footerSections.contact.address[1]}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} Reliance Trade International Pvt. Ltd.</span>
          <span>Genuine products. Trusted brands. Reliable support.</span>
        </div>
      </div>
    </footer>
  );
}
