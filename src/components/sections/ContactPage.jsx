import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { contactInfo } from '../../data/contact';

export function ContactPage({ onBack }) {
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <article className="contact-detail-page">
      {/* ── Top Bar / Breadcrumb ── */}
      <div className="shell mag-top-bar reveal-fade-in is-visible">
        <button
          type="button"
          className="mag-back-link"
          onClick={onBack || (() => { window.location.hash = '#home'; })}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <nav className="mag-breadcrumbs" aria-label="Breadcrumb">
          <a href="#home">Home</a>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Contact Us</span>
        </nav>
      </div>

      {/* ── Editorial Header ── */}
      <header className="shell contact-page-hero">
        <p className="eyebrow">
          <span></span> CONTACT US · HEAD OFFICE
        </p>
        <h1>
          Connect with <em>Reliance Trade International.</em>
        </h1>
        <p className="contact-page-lead">
          Reach our Kathmandu head office for dealership inquiries, commercial lubricant and battery
          supply, technical guidance, and nationwide distribution across Nepal.
        </p>
      </header>

      {/* ── Primary Contact Details + Interactive Map ── */}
      <section className="shell contact-page-main">
        <div className="contact-location-card contact-location-card--page">
          <div className="contact-details-panel">
            <p className="eyebrow">
              <span></span> CORPORATE HEADQUARTERS
            </p>
            <h2>
              {contactInfo.company}
            </h2>
            <p className="contact-details-lead">
              {contactInfo.parentGroup}. Authorized distributor for Mobil, IPOL, Eastman, and Volta
              across Nepal.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Building2 size={17} aria-hidden="true" />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">OFFICE ADDRESS</span>
                  <strong>{contactInfo.addressLine1}</strong>
                  <p>{contactInfo.addressLine2}</p>
                  <div className="contact-inline-actions">
                    <button
                      type="button"
                      className="pcc-copy"
                      onClick={() => handleCopy(contactInfo.fullAddress, 'address')}
                    >
                      {copiedKey === 'address' ? (
                        <>
                          <Check size={11} /> Copied address
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy address
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">PHONE &amp; WHATSAPP</span>
                  <p>
                    <a href={contactInfo.phoneHref} className="pcc-link">
                      {contactInfo.phone}
                    </a>
                  </p>
                  <div className="contact-inline-actions">
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pcc-sublink"
                    >
                      Chat on WhatsApp <ArrowUpRight size={11} />
                    </a>
                    <span className="contact-action-sep" aria-hidden="true">·</span>
                    <button
                      type="button"
                      className="pcc-copy"
                      onClick={() => handleCopy(contactInfo.phone, 'phone')}
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check size={11} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy number
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">EMAIL</span>
                  <p>
                    <a href={`mailto:${contactInfo.email}`} className="pcc-link">
                      {contactInfo.email}
                    </a>
                  </p>
                  <div className="contact-inline-actions">
                    <button
                      type="button"
                      className="pcc-copy"
                      onClick={() => handleCopy(contactInfo.email, 'email')}
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check size={11} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy email
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Clock size={17} aria-hidden="true" />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">OFFICE HOURS</span>
                  <p>{contactInfo.hours}</p>
                  <span className="contact-detail-note">{contactInfo.closedNote}</span>
                </div>
              </div>
            </div>

            <div className="contact-actions-bar">
              <a
                href={contactInfo.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn-primary"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Get Directions</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn-whatsapp"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent('General Inquiry - RTI Nepal')}`}
                className="contact-btn-secondary"
              >
                <Mail size={15} aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          <div className="contact-map-panel">
            <div className="contact-map-frame contact-map-frame--tall">
              <iframe
                title={`${contactInfo.company} — ${contactInfo.fullAddress}`}
                src={contactInfo.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Inquiry Channels Grid ── */}
      <section className="shell contact-departments-section">
        <div className="brand-section-header">
          <div>
            <p className="eyebrow">
              <span></span> INQUIRY CHANNELS
            </p>
            <h2>
              How can we <em>help your business?</em>
            </h2>
          </div>
          <p className="brand-section-sub">
            Select a department below to start a pre-addressed email inquiry directly with our Kathmandu team.
          </p>
        </div>

        <div className="contact-departments-grid">
          {contactInfo.departments.map((dept) => (
            <article key={dept.title} className="contact-dept-card">
              <div className="contact-dept-top">
                <span className="contact-dept-pill">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>{dept.brands}</span>
                </span>
              </div>
              <h3>{dept.title}</h3>
              <p>{dept.description}</p>
              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(dept.subject)}`}
                className="text-link"
              >
                Send Inquiry <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
