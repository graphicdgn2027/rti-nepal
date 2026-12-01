import React from 'react';
import { milestones } from '../../data/milestones';

export function About() {
  return (
    <section id="about" className="section shell about">
      <div>
        <p className="eyebrow">
          <span></span> THE OVERVIEW
        </p>
        <h2>
          A legacy of trust.
          <br />
          <em>
            A commitment
            <br />
            to progress.
          </em>
        </h2>
      </div>

      <div className="about-copy">
        <p className="lead">
          Connecting trusted products with the people and businesses that keep Nepal moving.
        </p>
        <p>
          Established in 1982, Reliance Trade International Pvt. Ltd. is a long-standing JB Group business with a
          focus on importing, marketing, and distributing quality products in Nepal.
        </p>
        <p>
          Over the decades, the company has developed its presence in automotive, commercial, industrial, and
          specialized lubrication applications.
        </p>
        <p>
          Its portfolio includes Mobil and IPOL lubricants, alongside Volta and Eastman battery and power
          solutions. The company continues to address evolving energy needs through energy-storage and power-backup
          products.
        </p>
        <a className="text-link" href="#/about-us">
          Discover more about us <span>↗</span>
        </a>
      </div>

      <div className="milestones">
        {milestones.map((m, i) => (
          <div key={i}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
