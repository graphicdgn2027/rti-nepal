import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Package,
  Plus,
} from 'lucide-react';

/* ── Scroll-reveal hook: fires once an element enters the viewport ── */
function useReveal(threshold = 0.12) {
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

export function ProductPage({ product, onBack }) {
  const [heroRef, heroVisible] = useReveal(0.08);
  const [statsRef, statsVisible] = useReveal(0.15);
  const [rangeRef, rangeVisible] = useReveal(0.1);
  const [specsRef, specsVisible] = useReveal(0.1);
  const [colophonRef, colophonVisible] = useReveal(0.15);
  const [openGradeIdx, setOpenGradeIdx] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenGradeIdx(null);
  }, [product.id]);

  /* Subtle magnetic tilt on feature image */
  const imgContainerRef = useRef(null);
  const handleMouseMove = useCallback((e) => {
    const el = imgContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = imgContainerRef.current;
    if (el) el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  }, []);

  return (
    <article className="product-magazine">
      {/* ── Top Bar / Breadcrumb ── */}
      <div className="shell mag-top-bar reveal-fade-in is-visible">
        <button
          type="button"
          className="mag-back-link"
          onClick={onBack || (() => { window.location.hash = '#products'; })}
          aria-label="Back to Products"
        >
          <ArrowLeft size={15} />
          <span>Back to Portfolio</span>
        </button>

        <nav className="mag-breadcrumbs" aria-label="Breadcrumb">
          <a href="#home">Home</a>
          <span className="crumb-sep">/</span>
          <a href="#products">Products</a>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">{product.name}</span>
        </nav>
      </div>

      {/* ── Product Cover Banner (24x6 Panoramic) ── */}
      {product.bannerImage && (
        <div className="shell mag-cover-banner reveal-fade-in is-visible">
          <img
            src={product.bannerImage}
            alt={`${product.name} Cover Banner`}
            className="mag-cover-banner-img"
          />
        </div>
      )}

      {/* ── Magazine Feature Header ── */}
      <header
        ref={heroRef}
        className={`shell mag-header reveal-fade-up ${heroVisible ? 'is-visible' : ''}`}
      >
        <div className="mag-header-grid">
          <div className="mag-header-copy">
            <div className="mag-eyebrow-row">
              <span className="mag-kicker">{product.tag}</span>
              <span className="mag-meta-dot" aria-hidden="true">·</span>
              <span className="mag-origin">Official Distribution Nepal</span>
            </div>

            <h1 className="mag-title">{product.name}</h1>
            <p className="mag-standfirst">{product.description}</p>

            <div className="mag-meta-strip">
              <span className="mag-meta-item">
                <ShieldCheck size={15} className="meta-ico" />
                <span>100% Genuine</span>
              </span>
              <span className="mag-meta-item">
                <CheckCircle2 size={15} className="meta-ico" />
                <span>Nationwide Supply</span>
              </span>
              <span className="mag-meta-item">
                <CheckCircle2 size={15} className="meta-ico" />
                <span>Technical Support</span>
              </span>
            </div>
          </div>

          <div className="mag-header-visual">
            <div
              className="mag-image-frame"
              ref={imgContainerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img src={product.detailImage || product.artImage} alt={product.detailAlt || product.artAlt} className="mag-hero-img" />
              <div className="mag-logo-badge">
                <img src={product.logo} alt={`${product.name} Logo`} />
              </div>
              <div className="img-shimmer-overlay" />
            </div>
          </div>
        </div>
      </header>

      {/* ── Editorial Key Figures Strip ── */}
      {product.stats && product.stats.length > 0 && (
        <section
          ref={statsRef}
          className={`shell mag-stats-band reveal-fade-up ${statsVisible ? 'is-visible' : ''}`}
        >
          <div className="mag-stats-grid">
            {product.stats.map((stat, idx) => (
              <div
                key={idx}
                className="mag-stat-cell stagger-item"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <span className="mag-stat-val">{stat.value}</span>
                <span className="mag-stat-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Editorial Product Range ── */}
      {product.productLines && product.productLines.length > 0 && (
        <section
          ref={rangeRef}
          className={`shell mag-section reveal-fade-up ${rangeVisible ? 'is-visible' : ''}`}
        >
          <div className="mag-section-head">
            <span className="mag-kicker">PRODUCT RANGE</span>
            <h2>Available Grades & Solutions</h2>
          </div>

          <div className="mag-range-grid">
            {product.productLines.map((line, idx) => {
              const tones = ['tone-blue', 'tone-slate', 'tone-sky', 'tone-rose'];
              const toneClass = tones[idx % tones.length];
              const isOpen = openGradeIdx === idx;
              return (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => setOpenGradeIdx(isOpen ? null : idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenGradeIdx(isOpen ? null : idx);
                    }
                  }}
                  className={`mag-range-item ${toneClass} ${isOpen ? 'is-open' : ''} stagger-item`}
                  style={{ animationDelay: `${0.06 + idx * 0.06}s` }}
                >
                  <div className="mag-range-top">
                    <span className="mag-range-cat">
                      <span className="kicker-dot" aria-hidden="true" />
                      {line.category}
                    </span>
                    <span className="mag-range-toggle" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </div>

                  <h3 className="mag-range-title">{line.name}</h3>
                  <div className="mag-range-spec">{line.specs}</div>

                  <div className="mag-range-pack">
                    <Package size={13} className="pack-ico" />
                    <span>{line.packSizes}</span>
                  </div>

                  <div className={`mag-range-drawer ${isOpen ? 'is-expanded' : ''}`}>
                    <div className="mag-range-drawer-inner">
                      <p className="mag-range-desc">{line.description}</p>
                    </div>
                  </div>

                  <span className="mag-range-rings" aria-hidden="true">
                    <span className="ring ring-1" />
                    <span className="ring ring-2" />
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Specifications & Applications Editorial Spread ── */}
      <section
        ref={specsRef}
        className={`shell mag-section reveal-fade-up ${specsVisible ? 'is-visible' : ''}`}
      >
        <div className="mag-spread-grid">
          <div className="mag-spread-col">
            <div className="mag-section-head compact">
              <span className="mag-kicker">SPECIFICATIONS</span>
              <h2>Standards & Specs</h2>
            </div>
            <dl className="mag-spec-list">
              {product.specifications?.slice(0, 5).map((spec, idx) => (
                <div
                  key={idx}
                  className="mag-spec-row table-row-reveal"
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mag-spread-col">
            <div className="mag-section-head compact">
              <span className="mag-kicker">APPLICATIONS</span>
              <h2>Where It’s Used</h2>
            </div>
            <ul className="mag-apps-list">
              {product.applications?.map((app, idx) => (
                <li
                  key={idx}
                  className="stagger-item"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <CheckCircle2 size={15} className="app-check" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Minimal Editorial Colophon (No Buttons) ── */}
      <footer
        ref={colophonRef}
        className={`shell mag-colophon reveal-fade-up ${colophonVisible ? 'is-visible' : ''}`}
      >
        <div className="mag-colophon-inner">
          <span className="mag-colophon-label">Distribution &amp; Technical Inquiries</span>
          <div className="mag-colophon-links">
            <a href={`mailto:info@rtinepal.com?subject=${encodeURIComponent(product.inquirySubject || `Inquiry for ${product.name}`)}`}>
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
