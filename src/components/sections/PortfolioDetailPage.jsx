import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Compass,
  Package,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { contactInfo } from '../../data/contact';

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

export function PortfolioDetailPage({ item, brand, entryFrom = 'products', onBack }) {
  const [heroRef, heroVisible] = useReveal(0.08);
  const [statsRef, statsVisible] = useReveal(0.15);
  const [rangeRef, rangeVisible] = useReveal(0.1);
  const [specsRef, specsVisible] = useReveal(0.1);
  const [colophonRef, colophonVisible] = useReveal(0.15);

  const [selectedSegment, setSelectedSegment] = useState('All');
  const [openGradeName, setOpenGradeName] = useState(null);

  const shortName = brand?.name || item.name.split(' ')[0];
  const categoryLabel = brand?.category || item.tag;
  const isFromBrands = entryFrom === 'brands';
  const backHash = isFromBrands ? '#brands' : '#products';

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSegment('All');
    setOpenGradeName(null);
  }, [item.id, entryFrom]);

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

  const segments = item.segments || brand?.segments || [];
  const visibleProductLines =
    selectedSegment === 'All'
      ? item.productLines || []
      : (item.productLines || []).filter(
          (line) => !line.segments || line.segments.includes(selectedSegment)
        );

  const handleSegmentSelect = (segment) => {
    setSelectedSegment(segment);
    setOpenGradeName(null);
  };

  return (
    <article className="product-magazine">
      {/* ── Top Bar / Breadcrumb ── */}
      <div className="shell mag-top-bar reveal-fade-in is-visible">
        <button
          type="button"
          className="mag-back-link"
          onClick={onBack || (() => { window.location.hash = backHash; })}
          aria-label={isFromBrands ? 'Back to Brands' : 'Back to Portfolio'}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{isFromBrands ? 'Back to Brands' : 'Back to Portfolio'}</span>
        </button>

        <nav className="mag-breadcrumbs" aria-label="Breadcrumb">
          <a href="#home">Home</a>
          <span className="crumb-sep">/</span>
          <a href={backHash}>{isFromBrands ? 'Our Brands' : 'Products'}</a>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">{isFromBrands ? shortName : item.name}</span>
        </nav>
      </div>

      {/* ── Panoramic Brand & Product Cover Banner ── */}
      {item.bannerImage && (
        <div className="shell mag-cover-banner reveal-fade-in is-visible">
          <img
            src={item.bannerImage}
            alt={`${item.name} Cover Banner`}
            className="mag-cover-banner-img"
          />
        </div>
      )}

      {/* ── Unified Brand & Portfolio Hero ── */}
      <header
        ref={heroRef}
        className={`shell mag-header reveal-fade-up ${heroVisible ? 'is-visible' : ''}`}
      >
        <div className="mag-header-grid">
          <div className="mag-header-copy">
            <div className="mag-eyebrow-row">
              <span className="mag-kicker">PARTNER BRAND · {item.tag}</span>
              <span className="mag-meta-dot" aria-hidden="true">·</span>
              <span className="mag-origin">Official Distribution Nepal</span>
            </div>

            <h1 className="mag-title">{item.name}</h1>
            <p className="mag-standfirst">{item.description}</p>
            {(item.about || brand?.about) && (
              <p className="mag-about-body">{item.about || brand.about}</p>
            )}

            <div className="mag-meta-strip">
              <span className="mag-meta-item">
                <ShieldCheck size={15} className="meta-ico" aria-hidden="true" />
                <span>Authorized Nepal Partner</span>
              </span>
              <span className="mag-meta-item">
                <CheckCircle2 size={15} className="meta-ico" aria-hidden="true" />
                <span>100% Genuine &amp; Nationwide Supply</span>
              </span>
              <span className="mag-meta-item">
                <Award size={15} className="meta-ico" aria-hidden="true" />
                <span>Technical Advisory</span>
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
              <img
                src={item.detailImage || brand?.heroImage || item.artImage}
                alt={item.detailAlt || item.artAlt}
                className="mag-hero-img"
              />
              <div className="mag-logo-badge">
                <img src={item.logo} alt={`${item.name} Logo`} />
              </div>
              <span className="brand-hero-cat-pill">{categoryLabel}</span>
              <div className="img-shimmer-overlay" />
            </div>
          </div>
        </div>
      </header>

      {/* ── Editorial Key Figures Strip ── */}
      {item.stats && item.stats.length > 0 && (
        <section
          ref={statsRef}
          className={`shell mag-stats-band reveal-fade-up ${statsVisible ? 'is-visible' : ''}`}
        >
          <div className="mag-stats-grid">
            {item.stats.map((stat, idx) => (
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

      {/* ── Combined Operating Segments & Product Range ── */}
      {(segments.length > 0 || (item.productLines && item.productLines.length > 0)) && (
        <section
          ref={rangeRef}
          className={`shell mag-section reveal-fade-up ${rangeVisible ? 'is-visible' : ''}`}
        >
          {segments.length > 0 && (
            <div className="mag-segments-wrap">
              <div className="brand-section-header">
                <div>
                  <span className="mag-kicker">WHERE WE OPERATE</span>
                  <h2>
                    Applications &amp; <em>industry segments.</em>
                  </h2>
                </div>
                <p className="brand-section-sub">
                  Select an operating segment to filter {shortName} product lines and supply coverage across Nepal.
                </p>
              </div>

              <div className="brand-segments-grid" role="tablist" aria-label="Operating segments">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedSegment === 'All'}
                  className={`brand-segment-card ${selectedSegment === 'All' ? 'is-active' : ''}`}
                  onClick={() => handleSegmentSelect('All')}
                >
                  <div className="segment-card-top">
                    <span className="segment-dot" aria-hidden="true" />
                    <Compass size={16} className="segment-icon" aria-hidden="true" />
                  </div>
                  <strong>All Segments</strong>
                  <span>Complete {shortName} portfolio</span>
                </button>

                {segments.map((segment, idx) => {
                  const isActive = selectedSegment === segment;
                  return (
                    <button
                      key={segment}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`brand-segment-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleSegmentSelect(segment)}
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
          )}

          {item.productLines && item.productLines.length > 0 && (
            <div className="mag-range-block">
              <div className="mag-section-head mag-range-head-row">
                <div>
                  <span className="mag-kicker">PRODUCT RANGE</span>
                  <h2>Available Grades &amp; Solutions</h2>
                </div>
                {selectedSegment !== 'All' && (
                  <button
                    type="button"
                    className="mag-filter-reset"
                    onClick={() => handleSegmentSelect('All')}
                  >
                    Showing {visibleProductLines.length} in {selectedSegment} · Show all
                  </button>
                )}
              </div>

              <div className="mag-range-grid">
                {visibleProductLines.map((line, idx) => {
                  const tones = ['tone-blue', 'tone-slate', 'tone-sky', 'tone-rose'];
                  const toneClass = tones[idx % tones.length];
                  const isOpen = openGradeName === line.name;
                  return (
                    <div
                      key={line.name}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onClick={() => setOpenGradeName(isOpen ? null : line.name)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setOpenGradeName(isOpen ? null : line.name);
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
                        <Package size={13} className="pack-ico" aria-hidden="true" />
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
            </div>
          )}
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
              <h2>Standards &amp; Specs</h2>
            </div>
            <dl className="mag-spec-list">
              {item.specifications?.map((spec, idx) => (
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
              {item.applications?.map((app, idx) => (
                <li
                  key={idx}
                  className="stagger-item"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <CheckCircle2 size={15} className="app-check" aria-hidden="true" />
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
          <span className="mag-colophon-label">
            Technical Guidance &amp; {shortName} Distribution · {contactInfo.addressLine1}, {contactInfo.addressLine2}
          </span>
          <div className="mag-colophon-links">
            <a href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(item.inquirySubject || `Inquiry for ${item.name}`)}`}>
              {contactInfo.email}
            </a>
            <span className="mag-meta-dot" aria-hidden="true">·</span>
            <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
            <span className="mag-meta-dot" aria-hidden="true">·</span>
            <a href="#/contact-us">Contact &amp; Map ↗</a>
          </div>
        </div>
      </footer>
    </article>
  );
}
