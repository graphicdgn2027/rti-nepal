import React, { useState, useEffect, useRef } from 'react';
import { products } from '../../data/products';

export function Products() {
  const [cardTransforms, setCardTransforms] = useState([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const stickyTop = window.innerWidth <= 900 ? 76 : 96;
          const step = window.innerWidth <= 900 ? 16 : 24;
          const windowHeight = window.innerHeight;

          const transforms = cardRefs.current.map((card, idx) => {
            if (!card) return { scale: 1, brightness: 1 };
            const nextCard = cardRefs.current[idx + 1];
            if (!nextCard) return { scale: 1, brightness: 1 };

            const nextRect = nextCard.getBoundingClientRect();
            const targetTop = stickyTop + (idx + 1) * step;

            // When nextCard approaches targetTop, this card smoothly scales down and darkens slightly
            const distance = Math.max(0, nextRect.top - targetTop);
            const range = windowHeight * 0.45;
            const factor = Math.min(1, Math.max(0, distance / range));

            const scale = 0.95 + 0.05 * factor;
            const brightness = 0.94 + 0.06 * factor;

            return { scale, brightness };
          });

          setCardTransforms(transforms);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="products" className="products section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span></span> IN FOCUS
            </p>
            <h2>
              Explore our
              <br />
              <em>product portfolio.</em>
            </h2>
          </div>
          <p>Trusted names and practical solutions for the road, the workplace, and the home.</p>
        </div>

        <div className="product-list">
          {products.map((item, index) => {
            const transform = cardTransforms[index] || { scale: 1, brightness: 1 };

            return (
              <article
                key={item.id}
                id={item.id}
                ref={el => (cardRefs.current[index] = el)}
                className={`product reveal ${item.reverse ? 'reverse' : ''}`}
                style={{
                  '--card-index': index,
                  transform: `scale(${transform.scale})`,
                  filter: `brightness(${transform.brightness})`,
                }}
              >
                <div className={`product-art ${item.artClass || ''}`.trim()}>
                  <img src={item.artImage} alt={item.artAlt} />
                  <div className="art-logo">
                    <img src={item.logo} alt="" />
                  </div>
                  <small>{item.tag}</small>
                </div>

                <div className="product-copy">
                  <span className="tag">{item.tag}</span>
                  <h3>
                    {item.title.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i === 0 && <br />}
                      </React.Fragment>
                    ))}
                  </h3>
                  <p>{item.description}</p>
                  <a
                    className="text-link"
                    href={`#/products/${item.id}`}
                  >
                    Explore Products <span>↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
