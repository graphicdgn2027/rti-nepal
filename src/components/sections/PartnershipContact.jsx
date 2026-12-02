import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { MapPin, Mail, Phone, MessageCircle, ArrowUpRight, Copy, Check } from 'lucide-react';
import { contactInfo } from '../../data/contact';

export function PartnershipContact() {
  const [copiedType, setCopiedType] = useState(null);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="partnership" className="partnership-wrap shell">
      <div className="partnership">
        {/* Left Column */}
        <div className="partnership-content">
          <p className="eyebrow light">
            <span></span>
            GROW WITH RELIANCE &bull; GET IN TOUCH
          </p>

          <h2>
            Let's build stronger<br />
            partnerships.
          </h2>

          <p className="partnership-lead">
            Connect with Reliance Trade International.
          </p>

          <p>
            Discover how our product portfolio and distribution expertise can support your business. For
            product information, distribution opportunities, and inquiries, get in touch with our team.
          </p>

          <div className="actions">
            <Button variant="white" href={`mailto:${contactInfo.email}?subject=Partnership%20inquiry`}>
              Partner With Us
            </Button>
            <Button variant="outline" href="#/contact-us">
              Contact &amp; Map
            </Button>
            <Button
              variant="outline"
              id="whatsapp"
              onClick={() => setShowWhatsAppModal(!showWhatsAppModal)}
            >
              WhatsApp Us
            </Button>
          </div>

          {showWhatsAppModal && (
            <div className="whatsapp-panel">
              <div className="whatsapp-panel-header">
                <span className="whatsapp-title">
                  <MessageCircle size={15} />
                  WhatsApp Connect
                </span>
                <button
                  type="button"
                  className="whatsapp-dismiss"
                  onClick={() => setShowWhatsAppModal(false)}
                  aria-label="Dismiss"
                >
                  ×
                </button>
              </div>
              <p className="whatsapp-desc">
                Chat with our team directly on WhatsApp or copy the number to call.
              </p>
              <div className="whatsapp-row">
                <a
                  href={contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-cta-link"
                >
                  Open WhatsApp <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  className="wa-copy-btn"
                  onClick={() => handleCopy(contactInfo.phone, 'whatsapp')}
                >
                  {copiedType === 'whatsapp' ? (
                    <>
                      <Check size={12} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy number
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column – Contact Card */}
        <div className="pcc-card">
          <div className="pcc-row">
            <span className="pcc-icon">
              <MapPin size={17} />
            </span>
            <div className="pcc-info">
              <span className="pcc-label">VISIT US</span>
              <p className="pcc-value">
                {contactInfo.addressLine1}
                <br />
                {contactInfo.addressLine2}
              </p>
              <a
                href={contactInfo.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pcc-sublink"
              >
                View on Google Maps <ArrowUpRight size={11} />
              </a>
            </div>
          </div>

          <div className="pcc-row">
            <span className="pcc-icon">
              <Mail size={17} />
            </span>
            <div className="pcc-info">
              <span className="pcc-label">EMAIL US</span>
              <p className="pcc-value">
                <a href={`mailto:${contactInfo.email}`} className="pcc-link">
                  {contactInfo.email}
                </a>
              </p>
              <button
                type="button"
                className="pcc-copy"
                onClick={() => handleCopy(contactInfo.email, 'email')}
              >
                {copiedType === 'email' ? (
                  <>
                    <Check size={11} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={11} /> Copy address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pcc-row pcc-row--last">
            <span className="pcc-icon">
              <Phone size={17} />
            </span>
            <div className="pcc-info">
              <span className="pcc-label">CALL US</span>
              <p className="pcc-value">
                <a href={contactInfo.phoneHref} className="pcc-link">
                  {contactInfo.phone}
                </a>
              </p>
              <span className="pcc-hours">{contactInfo.hours}</span>
            </div>
          </div>
        </div>

        <div className="partner-mark" aria-hidden="true">
          R<span>.</span>
        </div>
      </div>
    </section>
  );
}
