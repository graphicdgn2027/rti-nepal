import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Award,
  Layers,
  Compass,
} from 'lucide-react';

export function BrandPage({ brand, onBack }) {
  const [selectedSegment, setSelectedSegment] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSegment('All');
  }, [brand.id]);

  const handleBack = onBack || (() => {
    window.location.hash = '#brands';
  });

  return (
    <article className="brand-page-modern">
      {/* ── Top Breadcrumb Navigation Bar ── */}
      <nav className="shell brand-top-bar" aria-label="Brand breadcrumb">
        <button type="button" className="mag-back-link" onClick={handleBack}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Brands</span>
        </button>

        <div className="brand-crumbs">
          <a href="#home">Home</a>
          <span className="crumb-sep">/</span>
          <a href="#brands">Our Brands</a>
          <span className="crumb-sep">/</span>
          <span className="crumb-active">{brand.name}</span>
        </div>
      </nav>

      {/* ── Split Hero Section (Clean Editorial, No Buttons) ── */}
      <div className="shell brand-hero-modern">
        <div className="brand-hero-visual">
          <div className="brand-hero-frame">
            <img src={brand.heroImage} alt={brand.fullName} className="brand-hero-photo" />
            <div className="brand-hero-scrim" aria-hidden="true" />
            <div className="brand-hero-logo-chip">
              <img src={brand.logo} alt={brand.name} />
            </div>
            <span className="brand-hero-cat-pill">{brand.category}</span>
          </div>
        </div>

        <div className="brand-hero-details">
          <p className="eyebrow">
            <span></span> PARTNER BRAND · {brand.category.toUpperCase()}
          </p>

          <h1 className="brand-hero-heading">{brand.fullName}</h1>
          <p className="brand-hero-lead">{brand.short}</p>
          <p className="brand-hero-body">{brand.about}</p>

          <div className="brand-perks-strip">
            <span className="brand-perk">
              <ShieldCheck size={16} className="brand-perk-icon" aria-hidden="true" />
              <span>Authorized Nepal Partner</span>
            </span>
            <span className="brand-perk">
              <CheckCircle2 size={16} className="brand-perk-icon" aria-hidden="true" />
              <span>Nationwide Distribution</span>
            </span>
            <span className="brand-perk">
              <Award size={16} className="brand-perk-icon" aria-hidden="true" />
              <span>Technical Advisory</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Where We Operate: Interactive Segments Grid ── */}
      <div className="shell brand-section-block">
        <div className="brand-section-header">
          <div>
            <p className="eyebrow">
              <span></span> WHERE WE OPERATE
            </p>
            <h2>
              Applications &amp; <em>industry segments.</em>
            </h2>
          </div>
          <p className="brand-section-sub">
            Select an operating segment to inspect tailored {brand.name} supply coverage across Nepal.
          </p>
        </div>

        <div className="brand-segments-grid" role="tablist" aria-label="Operating segments">
          <button
            type="button"
            role="tab"
            aria-selected={selectedSegment === 'All'}
            className={`brand-segment-card ${selectedSegment === 'All' ? 'is-active' : ''}`}
            onClick={() => setSelectedSegment('All')}
          >
            <div className="segment-card-top">
              <span className="segment-dot" aria-hidden="true" />
              <Compass size={16} className="segment-icon" aria-hidden="true" />
            </div>
            <strong>All Segments</strong>
            <span>Complete {brand.name} portfolio</span>
          </button>

          {brand.segments.map((segment, idx) => {
            const isActive = selectedSegment === segment;
            return (
              <button
                key={segment}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`brand-segment-card ${isActive ? 'is-active' : ''}`}
                onClick={() => setSelectedSegment(segment)}
              >
                <div className="segment-card-top">
                  <span className="segment-dot" aria-hidden="true" />
                  <span className="segment-index">0{idx + 1}</span>
                </div>
                <strong>{segment}</strong>
                <span>Proven supply in Nepal</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Product Lines: Clean Editorial Cards (No Buttons) ── */}
      <div className="shell brand-section-block">
        <div className="brand-section-header">
          <div>
            <p className="eyebrow">
              <span></span> PRODUCT LINES
            </p>
            <h2>
              What we supply <em>for {brand.name}.</em>
            </h2>
          </div>
          <a href={`#/products/${brand.id}`} className="text-link">
            View product specifications <span>↗</span>
          </a>
        </div>

        <div className="brand-lines-grid">
          {brand.productLines.map((line, idx) => (
            <article key={line.name} className="brand-line-card">
              <div className="line-card-header">
                <span className="line-index-pill">
                  <Layers size={13} aria-hidden="true" />
                  <span>LINE 0{idx + 1}</span>
                </span>
                {selectedSegment !== 'All' && (
                  <span className="line-segment-tag">{selectedSegment}</span>
                )}
              </div>

              <h3>{line.name}</h3>
              <p>{line.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {/* ── Minimal Editorial Colophon (No Buttons) ── */}
      <footer className="shell mag-colophon">
        <div className="mag-colophon-inner">
          <span className="mag-colophon-label">
            Technical Guidance &amp; {brand.name} Distribution
          </span>
          <div className="mag-colophon-links">
            <a href={`mailto:info@rtinepal.com?subject=${encodeURIComponent(`Inquiry for ${brand.fullName}`)}`}>
              info@rtinepal.com
            </a>
            <span className="mag-meta-dot" aria-hidden="true">·</span>
            <a href="tel:+97714221124">+977-1-4221124</a>
          </div>
        </div>
      </footer>
    </article>
  );
}
