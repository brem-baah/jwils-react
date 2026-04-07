import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { WHY_CHOOSE, SITE } from '../data/siteData';
import './About.css';

export default function About() {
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
        title="About Us"
        description="Learn about Jwils Strategy Consult — our mission, vision, values, and the team behind the strategy."
        path="/about"
      />

      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">About Us</span>
          <h1 className="section-title section-title-light reveal d1">
            We Are <em>Jwils Strategy Consult</em>
          </h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 540 }}>
            A full-service marketing and growth agency helping brands grow, scale, and increase revenue through strategic marketing, creative content, and paid advertising.
          </p>
        </div>
      </div>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-img-col reveal-left">
              <div className="about-portrait">
                <div className="portrait-main">
                  <img src="/images/Judith.jpeg" alt="Judith Wilson — Founder, Jwils Strategy Consult" />
                </div>
                <div className="portrait-accent" />
                <div className="portrait-badge">
                  <i className="fas fa-award" />
                  <span>Founder &amp; Lead Strategist</span>
                </div>
              </div>
            </div>
            <div className="about-text-col reveal-right">
              <span className="eyebrow">Our Story</span>
              <h2 className="section-title">Built to Help Brands<br /><em>Grow With Purpose</em></h2>
              <p className="section-body">
                Jwils Strategy Consult is a business and marketing consulting firm dedicated to helping businesses, entrepreneurs, and startups achieve growth and maximize their potential.
              </p>
              <p className="section-body" style={{ marginTop: '1rem' }}>
                We provide services in strategic planning, marketing strategy, digital marketing, brand development, and business solutions — tailored to meet each client's unique needs. Our approach combines creativity, data-driven insights, and practical solutions to help clients succeed in competitive markets.
              </p>
              <div className="mvv-grid">
                <div className="mvv-card">
                  <i className="fas fa-eye" />
                  <h4>Vision</h4>
                  <p>To be Africa's leading brand and strategy hub.</p>
                </div>
                <div className="mvv-card">
                  <i className="fas fa-bullseye" />
                  <h4>Mission</h4>
                  <p>Empowering businesses to grow through strategic marketing and creative excellence.</p>
                </div>
              </div>
              <div className="values-row">
                <span className="badge badge-burgundy"><i className="fas fa-lightbulb" /> Innovation</span>
                <span className="badge badge-burgundy"><i className="fas fa-hands-helping" /> Empowerment</span>
                <span className="badge badge-burgundy"><i className="fas fa-star" /> Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="section section-cream">
        <div className="container">
          <div className="founder-section">
            <div className="reveal text-center" style={{ marginBottom: '3.5rem' }}>
              <span className="eyebrow">The Person Behind the Strategy</span>
              <h2 className="section-title">Meet Judith Wilson</h2>
            </div>
            <div className="founder-grid">
              <div className="founder-bio reveal-left">
                <p className="founder-intro">
                  Judith Wilson <em>(Miss Abena Wilson)</em> is a digital marketer, entrepreneur, media personality, and brand strategist with a proven track record of managing brands, leading marketing campaigns, and building strong digital identities.
                </p>
                <p className="section-body" style={{ marginTop: '1rem' }}>
                  With experience across multiple industries — fashion, beauty, hospitality, and entertainment — Judith brings a unique blend of creativity, strategy, and real-world insight to every client engagement.
                </p>
                <p className="section-body" style={{ marginTop: '1rem' }}>
                  She founded Jwils Strategy Consult to support businesses with high-level strategy, organized systems, and digital excellence — making premium marketing accessible to brands at every stage.
                </p>
                <ul className="founder-expertise">
                  <li><i className="fas fa-check-circle" /> Digital Marketing Strategy</li>
                  <li><i className="fas fa-check-circle" /> Brand Development &amp; Positioning</li>
                  <li><i className="fas fa-check-circle" /> Social Media Management</li>
                  <li><i className="fas fa-check-circle" /> Content Creation &amp; Campaigns</li>
                  <li><i className="fas fa-check-circle" /> Training &amp; Workshops</li>
                  <li><i className="fas fa-check-circle" /> Corporate Communications</li>
                </ul>
                <blockquote className="founder-quote">
                  "Clarity, creativity, and impact — that's the standard we hold every project to."
                </blockquote>
              </div>
              <div className="founder-img-wrap reveal-right">
                <img src="/images/judith-headshot.jpg" alt="Judith Wilson" className="founder-img" />
                <div className="founder-socials">
                  <a href={SITE.instagram} target="_blank" rel="noreferrer"><i className="fab fa-instagram" /></a>
                  <a href={SITE.linkedin}  target="_blank" rel="noreferrer"><i className="fab fa-linkedin-in" /></a>
                  <a href={SITE.youtube}   target="_blank" rel="noreferrer"><i className="fab fa-youtube" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section">
        <div className="container">
          <div className="text-center reveal" style={{ marginBottom: '3.5rem' }}>
            <span className="eyebrow">Our Edge</span>
            <h2 className="section-title">Why Brands Choose <em>Jwils Strategy</em></h2>
          </div>
          <div className="why-6-grid">
            {WHY_CHOOSE.map((item, i) => (
              <div key={i} className={`why6-card reveal d${Math.min(i + 1, 5)}`}>
                <div className="why6-icon"><i className={`fas ${item.icon}`} /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark text-center">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">Work With Us</span>
          <h2 className="section-title section-title-light reveal d1">Ready to Build <em>Something Great?</em></h2>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 460, margin: '0 auto 2.5rem' }}>
            Let's discuss your goals and build a strategy that drives real results for your business.
          </p>
          <div className="reveal d3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/book" className="btn btn-gold btn-lg">Book a Free Strategy Call</Link>
            <Link to="/services" className="btn btn-outline-white btn-lg">View Our Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
