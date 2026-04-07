import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { MEMBERSHIP_PLAN, SITE } from '../data/siteData';
import './Membership.css';

const PORTAL_FEATURES = [
  { icon: 'fa-chart-bar',       title: 'Reports & Analytics',    desc: 'Access your monthly performance reports and campaign results.' },
  { icon: 'fa-folder-open',     title: 'Files & Documents',      desc: 'Download your content calendars, brand assets, and strategy documents.' },
  { icon: 'fa-calendar-check',  title: 'Content Calendars',      desc: 'Pre-built monthly content plans ready for your brand.' },
  { icon: 'fa-comments',        title: 'Direct Communication',   desc: 'Message your account manager directly through the portal.' },
  { icon: 'fa-tasks',           title: 'Project Updates',        desc: 'Track the progress of your active campaigns and projects.' },
  { icon: 'fa-shield-halved',   title: 'Client-Only Resources',  desc: 'Exclusive templates, guides, and AI prompts for members.' },
];

export default function Membership() {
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
        title="Membership"
        description="Join the Jwils Strategy Membership — monthly marketing resources, content calendars, templates, and access to the client portal."
        path="/membership"
      />

      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">Membership</span>
          <h1 className="section-title section-title-light reveal d1">
            Monthly Marketing Resources<br /><em>For Business Owners</em>
          </h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 520 }}>
            Everything you need to stay consistent, strategic, and ahead of your competition — delivered every month.
          </p>
        </div>
      </div>

      {/* Membership Plan */}
      <section className="section">
        <div className="container">
          <div className="membership-grid">
            {/* Price Card */}
            <div className="membership-card reveal-left">
              <div className="mc-header">
                <span className="mc-label">Monthly Plan</span>
                <div className="mc-price">
                  <span className="mc-price-main">{MEMBERSHIP_PLAN.price}</span>
                  <span className="mc-price-per">{MEMBERSHIP_PLAN.period}</span>
                </div>
              </div>
              <div className="mc-body">
                <p className="mc-includes-label">What's included:</p>
                <ul className="mc-list">
                  {MEMBERSHIP_PLAN.includes.map((item, i) => (
                    <li key={i}><i className="fas fa-check-circle" /> {item}</li>
                  ))}
                </ul>
              </div>
              <div className="mc-footer">
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=Hello%2C%20I%20want%20to%20join%20the%20Jwils%20Strategy%20Membership.`}
                  target="_blank" rel="noreferrer"
                  className="btn btn-gold btn-lg mc-btn"
                >
                  <i className="fab fa-whatsapp" /> Join via WhatsApp
                </a>
                <p className="mc-note">Cancel anytime. Billed monthly.</p>
              </div>
            </div>

            {/* Value prop */}
            <div className="membership-value reveal-right">
              <span className="eyebrow">Why Membership?</span>
              <h2 className="section-title">Stop Guessing,<br /><em>Start Growing</em></h2>
              <p className="section-body">
                Most business owners waste time figuring out what to post, when to post, and how to market their business. Our membership removes that guesswork entirely.
              </p>
              <p className="section-body" style={{ marginTop: '1rem' }}>
                Every month you get a ready-to-use content calendar, caption templates, marketing guides, and AI prompts — specifically designed to help businesses like yours grow online consistently.
              </p>
              <div className="membership-benefits">
                <div className="mb-item"><i className="fas fa-bolt" /><span>Save hours of planning time monthly</span></div>
                <div className="mb-item"><i className="fas fa-chart-line" /><span>Stay consistent and grow your audience</span></div>
                <div className="mb-item"><i className="fas fa-lightbulb" /><span>Get fresh ideas delivered to you</span></div>
                <div className="mb-item"><i className="fas fa-lock" /><span>Exclusive members-only content</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Portal */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header text-center reveal">
            <span className="eyebrow">Client Portal</span>
            <h2 className="section-title">Your Premium <em>Client Portal</em></h2>
            <p className="section-body" style={{ maxWidth: 520, margin: '0 auto' }}>
              As a Jwils client, you get access to a dedicated portal — reports, files, calendars, and direct communication in one place. This is what a premium agency looks like.
            </p>
          </div>
          <div className="portal-grid">
            {PORTAL_FEATURES.map((f, i) => (
              <div key={i} className={`portal-card reveal d${Math.min(i + 1, 5)}`}>
                <div className="portal-icon"><i className={`fas ${f.icon}`} /></div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="portal-cta text-center reveal">
            <p className="section-body" style={{ marginBottom: '1.5rem' }}>
              Portal access is included with all active client packages. <Link to="/book" style={{ color: 'var(--burgundy)', fontWeight: 600 }}>Book a call</Link> to get started.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section home-cta-section" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--burgundy-dark) 100%)' }}>
        <div className="container text-center">
          <span className="eyebrow eyebrow-light reveal">Join Today</span>
          <h2 className="section-title section-title-light reveal d1">
            Ready to Grow <em>Consistently?</em>
          </h2>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 480, margin: '0 auto 2.5rem' }}>
            Join the membership and get your first month's content calendar and marketing resources within 48 hours.
          </p>
          <div className="reveal d3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`https://wa.me/${SITE.whatsapp}?text=Hello%2C%20I%20want%20to%20join%20the%20Jwils%20Strategy%20Membership.`} target="_blank" rel="noreferrer" className="btn btn-gold btn-lg">
              <i className="fab fa-whatsapp" /> Join Membership
            </a>
            <Link to="/book" className="btn btn-outline-white btn-lg">Book a Strategy Call</Link>
          </div>
        </div>
      </section>
    </>
  );
}
