import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { milestones } from '../../data/milestones';

const KEY_FOCUS_AREAS = [
  'Automotive and commercial vehicle lubricants',
  'Industrial and aviation lubricants',
  'Automotive, industrial, and backup power batteries',
  'Lithium-ion batteries & inverters',
  'Power backup solutions',
];

const FEATURE_IMAGES = {
  mobil: '/assets/Hero-image/mobil.png',
  ipol: '/assets/gear-scene.webp',
  eastman: '/assets/Hero-image/Eastman-design-desk-final.png',
  volta: '/assets/Hero-image/Volta Battery Mountain Sunrise Ad.png',
};

const BRAND_LOGOS = [
  { id: 'mobil', name: 'Mobil', src: '/assets/Mobil-logo.png', tag: 'Global Pioneer in Synthetic Lubrication' },
  { id: 'ipol', name: 'IPOL', src: '/assets/ipol-Logo.png', tag: 'Heavy Industrial & Automotive Lubricants' },
  { id: 'volta', name: 'Volta Batteries', type: 'volta', tag: 'Maintenance-Free Calcium Auto Batteries' },
  { id: 'eastman', name: 'Eastman', src: '/assets/Eastman Logo.png', tag: 'Tubular Inverters & Energy Storage' },
];

/* ── Scroll-reveal hook: fires once element enters viewport ── */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

export function AboutPage({ onBack }) {
  const [heroRef, heroVisible] = useReveal(0.08);
  const [overviewRef, overviewVisible] = useReveal(0.12);
  const [featuresRef, featuresVisible] = useReveal(0.1);

  const [hoveredBrand, setHoveredBrand] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="about-detail-page">
      {/* ── Top Back Bar ── */}
      <div className="shell about-top-bar reveal-fade-in is-visible">
        <button
          type="button"
          className="about-back-btn"
          onClick={onBack || (() => { window.location.hash = '#about'; })}
        >
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </button>

        <nav className="about-breadcrumbs" aria-label="Breadcrumb">
          <a href="#home">Home</a>
          <span>/</span>
          <span className="crumb-current">About Us</span>
        </nav>
      </div>

      {/* ── Panoramic Cover Banner ── */}
      <div className="shell about-cover-banner reveal-fade-in is-visible">
        <img
          src="/assets/cover/our-business-cover.png"
          alt="Reliance Trade International Cover Banner"
          className="about-cover-banner-img"
        />
      </div>

      {/* ── Hero Header ── */}
      <header
        ref={heroRef}
        className={`shell about-hero-header reveal-fade-up ${heroVisible ? 'is-visible' : ''}`}
      >
        <div className="about-hero-copy">
          <span className="about-hero-eyebrow">A JB GROUP COMPANY · EST. 1982</span>
          <h1 className="about-hero-title">
            <span>Reliance </span>
            <em>Trade International</em>
          </h1>
          <p className="about-hero-lead">
            Connecting trusted global lubricant and energy storage brands with the people and businesses that keep Nepal moving.
          </p>
        </div>
      </header>

      {/* ── Overview & Sidebar Grid ── */}
      <section
        ref={overviewRef}
        className={`shell about-overview-section reveal-fade-up ${overviewVisible ? 'is-visible' : ''}`}
      >
        <div className="about-overview-grid">
          {/* Left: Drop-cap Editorial Story + Interactive Brand Card */}
          <div className="about-main-col">
            <span className="about-kicker">THE OVERVIEW</span>
            <div className="about-story-columns">
              <p className="about-dropcap">
                Reliance Trade International Pvt. Ltd. (est. 1982) is a long-standing JB Group business with a focus on importing, marketing, and distributing quality products in Nepal. Over the decades, the company has developed its presence across automotive, commercial, industrial, and specialized lubrication applications.
              </p>
              <p>
                Its portfolio includes Mobil and IPOL lubricants, alongside Volta and Eastman battery and power solutions. Today, the company continues to address Nepal’s evolving energy needs through dependable energy-storage, inverter, and power-backup products.
              </p>
            </div>

            {/* Interactive Brands & Key Focus Areas Box */}
            <div className="about-focus-card">
              <div className="about-focus-logos">
                {BRAND_LOGOS.map((brand) => {
                  const isHovered = hoveredBrand === brand.id;
                  return (
                    <a
                      key={brand.id}
                      href={`#/products/${brand.id}`}
                      className={`about-focus-logo ${isHovered ? 'is-active' : ''}`}
                      aria-label={brand.name}
                      onMouseEnter={() => setHoveredBrand(brand.id)}
                      onMouseLeave={() => setHoveredBrand(null)}
                    >
                      {brand.type === 'volta' ? (
                        <span className="volta-wordmark">
                          <strong>VOLTA</strong>
                          <small>BATTERIES</small>
                        </span>
                      ) : (
                        <img src={brand.src} alt={brand.name} />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Dynamic Sub-cue for Hovered Brand */}
              <div className="about-brand-caption">
                <span>
                  {hoveredBrand
                    ? BRAND_LOGOS.find((b) => b.id === hoveredBrand)?.tag
                    : 'Authorized representation and nationwide distribution in Nepal'}
                </span>
              </div>

              <div className="about-focus-divider" />

              <h3 className="about-focus-heading">KEY FOCUS AREAS</h3>
              <ul className="about-focus-list">
                {KEY_FOCUS_AREAS.map((item, idx) => (
                  <li key={idx} className="focus-list-item">
                    <CheckCircle2 size={15} className="focus-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar: Interactive Milestones & Partner Card */}
          <aside className="about-sidebar-col">
            <div className="about-milestones-list">
              {milestones.map((m, idx) => (
                <div key={idx} className="about-milestone-item">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="about-partner-box">
              <h3>Partner with us</h3>
              <p>
                Connect with our team for authorized dealership, fleet supply, or commercial partnerships across Nepal.
              </p>
              <a href="#/contact-us" className="about-partner-link">
                <span>Contact details &amp; map</span>
                <ArrowRight size={14} className="partner-arrow" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ── Product Features (Alternating Interactive Showcase) ── */}
      <section
        ref={featuresRef}
        className={`about-features-section reveal-fade-up ${featuresVisible ? 'is-visible' : ''}`}
      >
        <div className="shell">
          <div className="about-features-head">
            <span className="about-kicker centered">PORTFOLIO</span>
            <h2>PRODUCT FEATURES</h2>
            <span className="about-features-rule" />
          </div>

          <div className="about-features-list">
            {products.map((product, idx) => {
              const isReversed = idx % 2 === 1;
              const imgSrc = FEATURE_IMAGES[product.id] || product.artImage;
              return (
                <div
                  key={product.id}
                  className={`about-feature-row ${isReversed ? 'is-reversed' : ''}`}
                >
                  <a
                    href={`#/products/${product.id}`}
                    className="about-feature-media"
                    aria-label={`View ${product.name}`}
                  >
                    <img src={imgSrc} alt={product.artAlt || product.name} className="feature-img" />
                    <div className="about-feature-badge">
                      <img src={product.logo} alt={`${product.name} logo`} />
                    </div>
                    <div className="about-shimmer-sweep" />
                  </a>

                  <div className="about-feature-copy">
                    <span className="about-feature-tag">{product.tag}</span>
                    <h3>
                      <a href={`#/products/${product.id}`}>{product.name}</a>
                    </h3>
                    <p>{product.description}</p>
                    <a href={`#/products/${product.id}`} className="about-feature-link">
                      <span>Explore {product.name}</span>
                      <ArrowRight size={14} className="feature-link-arrow" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
