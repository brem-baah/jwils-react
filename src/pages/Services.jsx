import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { SERVICES, SITE } from '../data/siteData';
import './Services.css';

export default function Services() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SEO
        title="Services"
        description="Full-service marketing solutions — strategy, social media, paid advertising, content creation, branding, and business growth consulting."
        path="/services"
      />

      {/* Page Header */}
      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">What We Offer</span>
          <h1 className="section-title section-title-light reveal d1">
            Marketing Services <em>Built for Results</em>
          </h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 560 }}>
            From strategy to execution — we provide everything your business needs to grow, scale, and increase revenue.
          </p>
        </div>
      </div>

      {/* Services Detail */}
      <section className="section">
        <div className="container">
          <div className="services-list">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`service-detail ${i % 2 !== 0 ? 'reverse' : ''} reveal`}>
                <div className="sd-icon-wrap">
                  <div className="sd-icon">
                    <i className={`fas ${s.icon}`} />
                  </div>
                  <div className="sd-number">0{i + 1}</div>
                </div>
                <div className="sd-content">
                  <span className="badge badge-burgundy">{s.category}</span>
                  <h2 className="sd-title">{s.title}</h2>
                  <p className="section-body">{s.description}</p>
                  <ul className="sd-features">
                    {s.features.map((f, j) => (
                      <li key={j}>
                        <i className="fas fa-check-circle" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/book" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                    Get Started <i className="fas fa-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cream">
        <div className="container text-center">
          <span className="eyebrow reveal">Ready to Start?</span>
          <h2 className="section-title reveal d1">Not Sure Which Service You Need?</h2>
          <p className="section-body reveal d2" style={{ maxWidth: 500, margin: '0 auto 2rem' }}>
            Book a free 30-minute discovery call and we'll recommend the right strategy for your business.
          </p>
          <div className="reveal d3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/book" className="btn btn-primary btn-lg">
              <i className="fas fa-calendar-check" /> Book a Free Call
            </Link>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">
              <i className="fab fa-whatsapp" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
