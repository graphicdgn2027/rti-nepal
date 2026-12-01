import React from 'react';
import { showcaseBrands } from '../../data/brands';

export function OurBrands() {
  return (
    <section id="brands" className="section shell">
      <div className="section-heading brand-heading">
        <div>
          <p className="eyebrow">
            <span></span> OUR BRANDS
          </p>
          <h2>
            Trusted brands.
            <br />
            <em>Reliable solutions.</em>
          </h2>
        </div>
        <p>A portfolio of established names, brought together to serve a wide range of needs across Nepal.</p>
      </div>

      <div className="brand-grid">
        {showcaseBrands.map(brand => (
          <a key={brand.id} href={`#brands/${brand.id}`}>
            <img src={brand.logo} alt={brand.name} />
            <span>{brand.category}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
