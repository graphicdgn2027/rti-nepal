import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

const FOCUS_AREAS = [
  {
    label: 'Automotive lubricants',
    slideIndex: 0,
    icon: (
      <>
        <path d="M3 15V6h11v9m0-6h4l3 4v4h-2m-5 0H9m-6-2v2h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </>
    ),
  },
  {
    label: 'Industrial lubricants',
    slideIndex: 1,
    icon: <path d="M3 20V10l6 3V9l6 3V5h4l2 15H3Zm4-4h1m3 0h1m4 0h1" />,
  },
  {
    label: 'Energy storage',
    slideIndex: 2,
    icon: (
      <>
        <rect x="3" y="6" width="17" height="12" rx="2" />
        <path d="M22 10v4M12 8l-3 5h4l-2 3" />
      </>
    ),
  },
];

const HERO_SLIDES = [
  {
    id: 'auto',
    src: '/assets/Hero-image/mobil.png',
    alt: 'Automotive & Commercial Vehicle Lubricants',
    tag: 'ON THE ROAD',
    title: 'Automotive & Commercial Lubricants',
    desc: 'High-performance lubricants engineered for trucks, commercial fleets, and passenger vehicles across Nepal.',
    brand: 'Mobil & IPOL',
  },
  {
    id: 'industrial',
    src: '/assets/Hero-image/ipol-banner-hero-section.png',
    alt: 'IPOL Industrial & Automotive Lubricants',
    tag: 'AT WORK',
    title: 'Industrial & Aviation Lubricants',
    desc: 'Specialized industrial greases, turbine oils, and aviation lubricants for demanding operating environments.',
    brand: 'IPOL & Industrial Solutions',
  },
  {
    id: 'energy',
    src: '/assets/Hero-image/Eastman-design-desk-final.png',
    alt: 'Lithium Batteries & Energy Storage',
    tag: 'STORED ENERGY',
    title: 'Lithium Batteries & Energy Storage',
    desc: 'Advanced lithium technology and energy storage solutions built for long cycle life and extreme reliability.',
    brand: 'Eastman Power',
  },
  {
    id: 'backup',
    src: '/assets/Hero-image/Volta Battery Mountain Sunrise Ad.png',
    alt: 'Volta Automotive & Power-Backup Batteries',
    tag: 'RELIABLE POWER',
    title: 'Power-Backup & Automotive Batteries',
    desc: 'Instant-cranking maintenance-free automotive batteries and dependable power storage for Nepal.',
    brand: 'Volta & Eastman',
  },
];

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sliderRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Parallax & scale scroll effect when page scrolls
  useEffect(() => {
    let ticking = false;
    const handleWindowScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          if (containerRef.current && scrolled < 900) {
            const factor = Math.min(1, scrolled / 700);
            containerRef.current.style.setProperty('--hero-scroll-y', `${scrolled * 0.1}px`);
            containerRef.current.style.setProperty('--hero-scroll-scale', `${1 + factor * 0.03}`);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  // Continuous auto-loop functionality
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        if (sliderRef.current) {
          const slideWidth = sliderRef.current.clientWidth;
          sliderRef.current.scrollTo({
            left: next * slideWidth,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToSlide = (index) => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.clientWidth;
      sliderRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth',
      });
    }
    setCurrentSlide(index);
  };

  const handlePrev = () => {
    const nextIdx = (currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    scrollToSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (currentSlide + 1) % HERO_SLIDES.length;
    scrollToSlide(nextIdx);
  };

  // Sync state with manual horizontal scrolling / swiping
  const handleScroll = () => {
    if (!sliderRef.current) return;
    const scrollLeft = sliderRef.current.scrollLeft;
    const slideWidth = sliderRef.current.clientWidth;
    if (slideWidth > 0) {
      const index = Math.round(scrollLeft / slideWidth);
      if (index !== currentSlide && index >= 0 && index < HERO_SLIDES.length) {
        setCurrentSlide(index);
      }
    }
  };

  return (
    <section id="home" className={`hero shell ${isMounted ? 'is-ready' : ''}`}>
      {/* Brand identity pill */}
      <div className="hero-identity">
        <div className="identity-photos" aria-hidden="true">
          <img src="/assets/Hero-image/mobil.png" alt="" />
          <img src="/assets/Hero-image/ipol-banner-hero-section.png" alt="" />
          <img src="/assets/Hero-image/Eastman-design-desk-final.png" alt="" />
          <img src="/assets/Hero-image/Volta Battery Mountain Sunrise Ad.png" alt="" />
        </div>
        <div className="identity-copy">
          <div className="identity-name">
            Reliance Trade International <small>Est. 1982</small>
          </div>
          <div className="identity-group">A JB Group company in Nepal</div>
        </div>
      </div>

      {/* Headline block */}
      <h1 className="hero-title">
        <span className="hero-line">
          <span>Powering Progress.</span>
        </span>
        <span className="hero-line">
          <span>
            <em>Building Trust.</em>
          </span>
        </span>
      </h1>

      <h2 className="hero-subhead">Lubricants &amp; Energy Storage Solutions</h2>

      <p className="hero-desc">
        A long-standing JB Group company serving automotive, commercial, industrial, and aviation lubricant
        markets, alongside battery, inverter, and energy storage solutions across Nepal.
      </p>

      {/* Primary actions */}
      <div className="hero-actions">
        <Button variant="primary" href="#products">
          Explore Our Products
        </Button>
        <Button variant="secondary" href="#partnership">
          Partner With Us
        </Button>
      </div>

      {/* Focus area interactive chips */}
      <ul className="hero-focus" aria-label="Our focus areas">
        {FOCUS_AREAS.map((area, idx) => {
          const isActive =
            idx === currentSlide || (idx === 2 && currentSlide >= 2);
          return (
            <li
              key={area.label}
              className={isActive ? 'is-active' : ''}
              onClick={() => scrollToSlide(area.slideIndex)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  scrollToSlide(area.slideIndex);
                }
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {area.icon}
              </svg>
              <span>{area.label}</span>
            </li>
          );
        })}
      </ul>

      {/* Hero Image Slider with Height Increase, Scroll Effect & Left/Right Buttons */}
      <div
        className="hero-slider-wrap"
        ref={containerRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="hero-slider-track"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {HERO_SLIDES.map((slide, i) => (
            <div className="hero-slide" key={slide.id}>
              <img
                src={slide.src}
                alt={slide.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              <div className="hero-slide-overlay" aria-hidden="true" />
              <div className="hero-slide-caption">
                <h3 className="hero-slide-title">{slide.title}</h3>
                <p className="hero-slide-desc">{slide.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Left Navigation Button */}
        <button
          type="button"
          className="hero-nav-btn hero-nav-prev"
          onClick={handlePrev}
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Floating Right Navigation Button */}
        <button
          type="button"
          className="hero-nav-btn hero-nav-next"
          onClick={handleNext}
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>

        {/* Slide Indicators & Counter */}
        <div className="hero-slider-controls">
          <div className="hero-slider-dots">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`hero-dot ${currentSlide === idx ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <span className="hero-slider-counter">
            0{currentSlide + 1} <i>/</i> 0{HERO_SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
