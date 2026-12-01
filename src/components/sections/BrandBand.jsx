import React from 'react';
import { partnerBrands } from '../../data/brands';

export function BrandBand() {
  return (
    <div className="brand-band reveal">
      <div className="shell brand-band-inner">
        <span className="brand-band-label">
          <span className="brand-label-bar" aria-hidden="true"></span>
          <span>OUR BRAND</span>
        </span>
        <div className="brand-band-logos">
          {partnerBrands.map((brand) => (
            <a
              key={brand.name}
              href={`#products/${brand.id || brand.name.toLowerCase()}`}
              className="brand-band-item"
              title={`${brand.name} Details`}
            >
              <img src={brand.logo} alt={brand.alt || brand.name} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
