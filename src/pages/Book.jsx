import { useState, useEffect } from 'react';
import SEO from '../components/ui/SEO';
import { CONSULTATION_PLAN, SITE } from '../data/siteData';
import './Book.css';

export default function Book() {
  const [form, setForm]     = useState({ name: '', email: '', phone: '', business: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    return e;
  };

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    setStatus('sending');
    try {
      const res  = await fetch('/api/book.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'booking' }),
      });
      const data = await res.json();
      setStatus(data.success ? 'success' : 'error');
      if (data.success) setForm({ name: '', email: '', phone: '', business: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <SEO
        title="Book a Strategy Session"
        description="Book a free or paid strategy consultation with Jwils Strategy Consult. Get a custom marketing plan for your business."
        path="/book"
      />

      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">Strategy Session</span>
          <h1 className="section-title section-title-light reveal d1">
            Book a <em>Strategy Session</em>
          </h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 500 }}>
            Schedule a consultation and let's discuss how to grow your business with the right marketing strategy.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="book-grid">
            {/* Plan Card */}
            <div className="book-plan reveal-left">
              <div className="plan-card">
                <div className="plan-badge">Most Popular</div>
                <h2 className="plan-title">{CONSULTATION_PLAN.title}</h2>
                <div className="plan-price">
                  <span className="plan-price-main">{CONSULTATION_PLAN.price}</span>
                  <span className="plan-price-usd">/ {CONSULTATION_PLAN.usd}</span>
                </div>
                <div className="plan-duration">
                  <i className="fas fa-clock" /> {CONSULTATION_PLAN.duration}
                </div>
                <div className="plan-divider" />
                <ul className="plan-includes">
                  {CONSULTATION_PLAN.includes.map((item, i) => (
                    <li key={i}><i className="fas fa-check-circle" /> {item}</li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=Hello%2C%20I'd%20like%20to%20book%20a%20strategy%20session.`}
                  target="_blank" rel="noreferrer"
                  className="btn btn-gold btn-lg plan-wa-btn"
                >
                  <i className="fab fa-whatsapp" /> Book via WhatsApp
                </a>
              </div>

              {/* Free call teaser */}
              <div className="free-call-card">
                <i className="fas fa-gift" />
                <div>
                  <h4>Free Discovery Call</h4>
                  <p>Not ready to commit? Book a free 20-minute discovery call first — no obligation.</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="book-form-wrap reveal-right">
              <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Request a Session</h2>
              <p className="section-body" style={{ marginBottom: '2rem' }}>Fill in your details and we'll reach out to confirm your booking within 24 hours.</p>

              {status === 'success' ? (
                <div className="form-success">
                  <i className="fas fa-check-circle" />
                  <h3>Booking Request Sent!</h3>
                  <p>We'll confirm your session within 24 hours via email or WhatsApp.</p>
                  <button className="btn btn-primary" onClick={() => setStatus('idle')}>Book Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input className={`form-input ${errors.name ? 'error' : ''}`} name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Business Name</label>
                      <input className="form-input" name="business" value={form.business} onChange={handleChange} placeholder="Your business" />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input className={`form-input ${errors.email ? 'error' : ''}`} name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone / WhatsApp *</label>
                      <input className={`form-input ${errors.phone ? 'error' : ''}`} name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+233 ..." />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">What do you want to achieve?</label>
                    <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your business goals and current marketing challenges..." rows={4} />
                  </div>
                  {status === 'error' && (
                    <div className="form-submit-error">
                      <i className="fas fa-exclamation-circle" /> Something went wrong. Please try again or WhatsApp us directly.
                    </div>
                  )}
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={status === 'sending'}>
                    {status === 'sending'
                      ? <><span className="spinner" /> Sending...</>
                      : <><i className="fas fa-calendar-check" /> Request Session</>
                    }
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
