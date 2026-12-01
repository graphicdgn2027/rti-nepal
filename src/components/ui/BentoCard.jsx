import React, { useState } from 'react';
import { Plus, ArrowRight, ArrowUpRight } from 'lucide-react';

export function BentoCard({ card }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  return (
    <details
      className={`bento-card ${card.cardClass} ${isOpen ? 'is-open' : ''}`}
      open={true}
    >
      <summary
        onClick={toggleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            toggleOpen(e);
          }
        }}
        tabIndex={0}
      >
        <div className="bento-top">
          <div className="bento-icon" aria-hidden="true">
            {card.id === 'auto' && (
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M5 20h22l-2-7H9L5 20Zm2 0v4m18-4v4M10 20h.1M22 20h.1M9 13l2-5h10l3 5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {card.id === 'industrial' && (
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M4 26V13l8 4v-4l8 4V9h5v17H4ZM8 22h2m4 0h2m4 0h2M21 9l1-5h2l1 5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {card.id === 'lubrication' && (
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M16 4s-8 9.5-8 15a8 8 0 0 0 16 0C24 13.5 16 4 16 4Zm-4 15a4 4 0 0 0 4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {card.id === 'energy' && (
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M5 10h22v15H5V10Zm7-3h8v3h-8V7Zm2 7-2 5h4l-1 4 5-6h-4l1-3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {card.id === 'backup' && (
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M12 5h8m-4 0v9m-5-5a8 8 0 1 0 10 0"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
          <button
            type="button"
            className={`bento-action ${isOpen ? 'action-active' : ''}`}
            aria-label={isOpen ? 'Close details' : 'Open details'}
            onClick={toggleOpen}
          >
            <Plus size={18} className={`action-icon ${isOpen ? 'is-rotated' : ''}`} />
          </button>
        </div>

        <div className="bento-content">
          <span className="bento-kicker">
            <span className="kicker-dot" aria-hidden="true"></span>
            {card.kicker}
          </span>
          <h3 className="bento-title">
            {card.title.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i === 0 && <br />}
              </React.Fragment>
            ))}
          </h3>
          <p className="bento-description">{card.description}</p>
          <span className="bento-prompt">
            <span>{isOpen ? 'Close details' : 'Discover this area'}</span>
            <ArrowRight size={14} className="prompt-arrow" aria-hidden="true" />
          </span>
        </div>

        {/* Ambient decorative background art for engaging visual depth */}
        {card.id === 'lubrication' && (
          <span className="bento-bg-art bento-art-lubrication" aria-hidden="true">
            <span className="art-ring ring-1"></span>
            <span className="art-ring ring-2"></span>
            <span className="art-glow"></span>
          </span>
        )}
        {card.id === 'energy' && (
          <span className="bento-bg-art bento-art-energy" aria-hidden="true">
            <span className="art-ring ring-1"></span>
            <span className="art-ring ring-2"></span>
            <span className="art-glow"></span>
          </span>
        )}
        {card.id === 'backup' && (
          <span className="bento-bg-art bento-art-backup" aria-hidden="true">
            <span className="art-ring ring-1"></span>
            <span className="art-ring ring-2"></span>
            <span className="art-glow"></span>
          </span>
        )}

        {card.hasAutoArt && (
          <span className="auto-art" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        )}
        {card.hasIndustrialArt && <span className="industrial-art" aria-hidden="true"></span>}
      </summary>

      <div className={`bento-drawer ${isOpen ? 'is-expanded' : ''}`}>
        <div className="bento-drawer-inner">
          <div className="bento-detail">
            <p>{card.detailText}</p>
            <div className="bento-tags">
              {card.links.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="bento-tag"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} className="tag-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
