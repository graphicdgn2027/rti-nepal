import React from 'react';
import { expertiseCards } from '../../data/expertise';
import { BentoCard } from '../ui/BentoCard';

export function Expertise() {
  return (
    <section id="expertise" className="expertise section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span></span> OUR EXPERTISE
            </p>
            <h2>
              Solutions across
              <br />
              <em>industries.</em>
            </h2>
          </div>
          <p>
            From the vehicles on our roads to the systems that power everyday life, we bring trusted solutions to
            diverse needs.
          </p>
        </div>

        <div className="expert-grid bento-grid">
          {expertiseCards.map(card => (
            <BentoCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
