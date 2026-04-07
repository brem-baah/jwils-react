import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { SERVICES, WHY_CHOOSE, PROCESS_STEPS, TESTIMONIALS, SITE } from '../data/siteData';
import './Home.css';

const PROOF_IMAGES = [1,2,3,4,5,6,7,''];

export default function Home() {
  const [countdown, setCountdown] = useState({ days: '--', hours: '--', mins: '--', secs: '--' });

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Live countdown to May 2 2026
  useEffect(() => {
    const eventDate = new Date('May 2, 2026 08:00:00').getTime();
    const tick = () => {
      const diff = eventDate - Date.now();
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      setCountdown({
        days:  Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins:  Math.floor((diff % 3600000) / 60000),
        secs:  Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <SEO path="/" />

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="container hero-inner">
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            Full-Service Marketing &amp; Growth Agency
          </div>
          <h1 className="hero-headline">
            We Help Brands <em>Grow,</em><br />
            Scale &amp; Increase Revenue.
          </h1>
          <p className="hero-sub">
            Strategic marketing, content creation, and paid advertising — for startups, small businesses, and premium brands locally and internationally.
          </p>
          <div className="hero-ctas">
            <Link to="/book" className="btn btn-gold btn-lg">
              <i className="fas fa-calendar-check" /> Book a Free Strategy Call
            </Link>
            <Link to="/services" className="btn btn-outline-white btn-lg">
              View Our Services
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">50<span>+</span></div>
              <div className="hero-stat-label">Brands Served</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-num">5<span>+</span></div>
              <div className="hero-stat-label">Years Experience</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-num">6</div>
              <div className="hero-stat-label">Industries</div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-cue">
          <div className="hero-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="ticker">
        <div className="ticker-track">
          {['Marketing Strategy','Social Media','Paid Advertising','Content Creation','Branding','Business Growth',
            'Marketing Strategy','Social Media','Paid Advertising','Content Creation','Branding','Business Growth'].map((t, i) => (
            <span key={i} className="ticker-item">
              {t} <span className="ticker-dot">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── WHAT WE DO ── */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header text-center reveal">
            <span className="eyebrow">What We Do</span>
            <h2 className="section-title">Strategic Marketing Solutions<br /><em>Built for Growth</em></h2>
            <p className="section-body" style={{ maxWidth: 580, margin: '0 auto' }}>
              At Jwils Strategy Consult, we provide strategic marketing solutions designed to help businesses grow and stand out in competitive markets.
            </p>
          </div>
          <div className="services-preview-grid">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`service-preview-card reveal d${Math.min(i + 1, 5)}`}>
                <div className="spc-icon"><i className={`fas ${s.icon}`} /></div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <Link to="/services" className="spc-link">
                  Learn more <i className="fas fa-arrow-right" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-primary btn-lg reveal">
              View All Services <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section">
        <div className="container">
          <div className="why-grid">
            <div className="why-left reveal-left">
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="section-title">Why Brands Choose<br /><em>Jwils Strategy</em></h2>
              <p className="section-body">
                We go beyond marketing tactics. We build strategies that align with your business goals and deliver measurable results consistently.
              </p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/book" className="btn btn-primary">Book a Free Call</Link>
                <Link to="/about" className="btn btn-secondary">About Us</Link>
              </div>
            </div>
            <div className="why-right">
              {WHY_CHOOSE.map((item, i) => (
                <div key={i} className={`why-item reveal d${Math.min(i + 1, 5)}`}>
                  <div className="why-icon"><i className={`fas ${item.icon}`} /></div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header text-center reveal">
            <span className="eyebrow eyebrow-light">Our Process</span>
            <h2 className="section-title section-title-light">How We Work</h2>
            <p className="section-body section-body-light" style={{ maxWidth: 520, margin: '0 auto' }}>
              A structured, transparent process from day one — so you always know what's happening with your marketing.
            </p>
          </div>
          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className={`process-card reveal d${i + 1}`}>
                <div className="process-num">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF GALLERY ── */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header text-center reveal">
            <span className="eyebrow">In The Room</span>
            <h2 className="section-title">Proven Results,<br /><em>Real People</em></h2>
          </div>
        </div>
        {/* Full-width carousel — outside container intentionally */}
        <div className="proof-carousel">
          <div className="proof-track">
            {/* Duplicated for seamless loop */}
            {[...PROOF_IMAGES, ...PROOF_IMAGES].map((n, i) => (
              <div key={i} className="proof-slide">
                <img
                  src={n === '' ? '/images/proof-meeting.jpeg' : `/images/proof-meeting (${n}).jpeg`}
                  alt={`Jwils event`}
                  className="proof-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS PROMO ── */}
      <section className="events-promo-section section">
        <div className="container">
          <div className="events-promo-card reveal">
            {/* Left */}
            <div className="events-promo-left">
              <div className="events-badge">
                <i className="fas fa-calendar-check" /> Upcoming Event
              </div>
              <h2 className="events-promo-heading">
                Business Growth<br />
                <em>Implementation Intensive</em>
              </h2>
              <div className="events-details-row">
                <span><i className="fas fa-map-marker-alt" /> Osu, Accra</span>
                <span><i className="fas fa-calendar-alt" /> 2nd May 2026</span>
                <span><i className="fas fa-users" /> 50 seats only</span>
              </div>
              <p className="events-promo-desc">
                Learn content creation, ads setup, and funnel strategy — all in one intensive day. Walk in with ideas. Walk out with a working system.
              </p>
              <a href="https://jwils-events.netlify.app" target="_blank" rel="noreferrer" className="btn-event-cta">
                View Full Event Details <i className="fas fa-external-link-alt" />
              </a>
            </div>
            {/* Right — image + live countdown */}
            <div className="events-promo-right">
              <img src="/images/proof-meeting (3).jpeg" alt="Jwils Event" className="events-promo-img" />
              <div className="events-promo-overlay">
                <div className="events-countdown-mini">
                  <div className="mini-count-item">
                    <span className="mini-val">{countdown.days}</span>
                    <span className="mini-lbl">Days</span>
                  </div>
                  <div className="mini-count-item">
                    <span className="mini-val">{countdown.hours}</span>
                    <span className="mini-lbl">Hrs</span>
                  </div>
                  <div className="mini-count-item">
                    <span className="mini-val">{countdown.mins}</span>
                    <span className="mini-lbl">Min</span>
                  </div>
                  <div className="mini-count-item">
                    <span className="mini-val">{countdown.secs}</span>
                    <span className="mini-lbl">Sec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS + GOOGLE CTA ── */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header text-center reveal">
            <span className="eyebrow">Client Voices</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className={`testimonial-card reveal d${i + 1}`}>
                <div className="testimonial-stars">
                  {Array(t.stars).fill(0).map((_, j) => <i key={j} className="fas fa-star" />)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  {t.image
                    ? <img src={t.image} alt={t.name} className="testimonial-avatar-img" />
                    : <div className="testimonial-avatar"><i className="fas fa-user" /></div>
                  }
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Reviews CTA — properly wrapped */}
          <div className="google-cta reveal">
            <div className="google-cta-inner">
              <div className="google-cta-left">
                <img
                  src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                  alt="Google"
                  className="google-logo"
                />
                <div className="google-stars">★★★★★</div>
                <span className="google-rated">Rated on Google</span>
              </div>
              <div className="google-cta-divider" />
              <div className="google-cta-right">
                <p>Read more reviews or share your experience with Jwils Strategy Consult.</p>
                <div className="google-cta-btns">
                  <a href="https://lnk.ink/leave-a-review" target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Leave a Review <i className="fas fa-external-link-alt" />
                  </a>
                  <a href="https://shorter.me/zir5-" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    Read All Reviews <i className="fas fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section home-cta-section">
        <div className="container">
          <div className="home-cta-inner reveal">
            <div className="home-cta-text">
              <span className="eyebrow eyebrow-light">Ready to Grow?</span>
              <h2 className="section-title section-title-light">
                Let's Build Your <em>Growth Strategy</em> Today.
              </h2>
              <p className="section-body section-body-light">
                Book a free strategy call and let's discuss how Jwils Strategy Consult can help your business grow.
              </p>
            </div>
            <div className="home-cta-actions">
              <Link to="/book" className="btn btn-gold btn-lg">
                <i className="fas fa-calendar-check" /> Book a Free Call
              </Link>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-outline-white btn-lg">
                <i className="fab fa-whatsapp" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}