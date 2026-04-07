import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES, SITE } from '../data/siteData';
import './Portfolio.css';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const gridRef = useRef(null);

  // Filtered items — recomputed whenever filter changes
  const filtered = activeFilter === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(p => p.category === activeFilter);

  // Scroll reveal on mount only
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Animate grid items when filter changes
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.portfolio-item');
    if (!cards) return;
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 60);
    });
  }, [activeFilter]);

  const handleFilter = (cat) => {
    setActiveFilter(cat);
  };

  return (
    <>
      <SEO
        title="Portfolio"
        description="See the brands and projects Jwils Strategy Consult has worked with across social media, branding, ads, and content creation."
        path="/portfolio"
      />

      {/* Header */}
      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">Our Work</span>
          <h1 className="section-title section-title-light reveal d1">
            Brands We've Helped <em>Grow</em>
          </h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 520 }}>
            We've worked with businesses across various industries, helping them grow through strategic marketing and creative content.
          </p>
        </div>
      </div>

      {/* Portfolio grid */}
      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className="portfolio-filters reveal">
            {PORTFOLIO_CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => handleFilter(cat)}
                type="button"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="portfolio-grid" ref={gridRef}>
            {filtered.map(item => (
              <div key={item.id} className="portfolio-item">
                <div className="portfolio-thumb">
                  {item.image
                    ? <img src={item.image} alt={item.client} />
                    : (
                      <div className="portfolio-placeholder">
                        <i className="fas fa-image" />
                      </div>
                    )
                  }
                  <div className="portfolio-overlay">
                    <span className="badge badge-gold">{item.category}</span>
                  </div>
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-tag">{item.service}</span>
                  <h3 className="portfolio-client">{item.client}</h3>
                  <p className="portfolio-desc">{item.description}</p>
                  <div className="portfolio-result">
                    <i className="fas fa-chart-line" />
                    {item.result}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-results">
              <i className="fas fa-folder-open" />
              <p>No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Case study teaser */}
      <section className="section section-cream">
        <div className="container">
          <div className="case-study-teaser reveal">
            <div className="cs-left">
              <span className="eyebrow">Case Study</span>
              <h2 className="section-title">Real Results,<br /><em>Real Brands</em></h2>
              <p className="section-body">
                Managed content for brands in beauty and lifestyle space — improving content consistency, audience engagement, and brand visibility.
              </p>
              <ul className="cs-results">
                <li><i className="fas fa-check-circle" /> Increased engagement by up to 70%</li>
                <li><i className="fas fa-check-circle" /> Consistent brand presence across platforms</li>
                <li><i className="fas fa-check-circle" /> Measurable increase in leads and sales</li>
                <li><i className="fas fa-check-circle" /> Brand visibility growth across industries</li>
              </ul>
            </div>
            <div className="cs-right">
              <div className="cs-stat-card">
                <div className="cs-stat">
                  <div className="cs-stat-num">70<span>%</span></div>
                  <div className="cs-stat-label">Avg. Engagement Increase</div>
                </div>
                <div className="cs-stat">
                  <div className="cs-stat-num">50<span>+</span></div>
                  <div className="cs-stat-label">Brands Managed</div>
                </div>
                <div className="cs-stat">
                  <div className="cs-stat-num">6</div>
                  <div className="cs-stat-label">Industries Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container text-center">
          <span className="eyebrow reveal">Ready to Be Next?</span>
          <h2 className="section-title reveal d1">Let's Add Your Brand to This List</h2>
          <div className="reveal d2" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
            <Link to="/book" className="btn btn-primary btn-lg">Book a Free Strategy Call</Link>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">
              <i className="fab fa-whatsapp" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
