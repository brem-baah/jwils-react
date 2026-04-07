import { useState, useEffect } from 'react';
import SEO from '../components/ui/SEO';
import { SITE, FAQS } from '../data/siteData';
import './Contact.css';

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen(v => !v)}>
        {q}
        <i className={`fas fa-chevron-${open ? 'up' : 'down'}`} />
      </button>
      <div className="faq-a">{a}</div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm]     = useState({ name: '', business: '', email: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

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
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.service)        e.service = 'Please select a service';
    if (!form.message.trim()) e.message = 'Message is required';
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
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', business: '', email: '', phone: '', service: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Jwils Strategy Consult. Let's grow your business together."
        path="/contact"
      />

      <div className="page-header section-dark">
        <div className="container">
          <span className="eyebrow eyebrow-light reveal">Get in Touch</span>
          <h1 className="section-title section-title-light reveal d1">Let's Grow Your <em>Business</em></h1>
          <p className="section-body section-body-light reveal d2" style={{ maxWidth: 500 }}>
            Fill out the form below, call, or message us on WhatsApp — we typically respond within a few hours.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Details */}
            <div className="contact-details reveal-left">
              <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Contact Details</h2>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-envelope" /></div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="fab fa-whatsapp" /></div>
                <div>
                  <div className="contact-label">WhatsApp</div>
                  <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">{SITE.phone}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-map-marker-alt" /></div>
                <div>
                  <div className="contact-label">Location</div>
                  <span>{SITE.location}</span>
                </div>
              </div>

              <div className="contact-socials">
                <a href={SITE.instagram} target="_blank" rel="noreferrer"><i className="fab fa-instagram" /></a>
                <a href={SITE.linkedin}  target="_blank" rel="noreferrer"><i className="fab fa-linkedin-in" /></a>
                <a href={SITE.youtube}   target="_blank" rel="noreferrer"><i className="fab fa-youtube" /></a>
                <a href={SITE.tiktok}    target="_blank" rel="noreferrer"><i className="fab fa-tiktok" /></a>
                <a href={SITE.facebook}  target="_blank" rel="noreferrer"><i className="fab fa-facebook-f" /></a>
              </div>

              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d394.3385250669329!2d-0.22195126156679632!3d5.631227068176116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sgh!4v1756894821558!5m2!1sen!2sgh"
                  width="100%" height="220"
                  style={{ border: 0, borderRadius: 12 }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Jwils Strategy Consult Location"
                />
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap reveal-right">
              <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Send a Message</h2>

              {status === 'success' ? (
                <div className="form-success">
                  <i className="fas fa-check-circle" />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" onClick={() => setStatus('idle')}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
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
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input className={`form-input ${errors.email ? 'error' : ''}`} name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input className="form-input" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+233 ..." />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Service Needed *</label>
                    <select className={`form-select ${errors.service ? 'error' : ''}`} name="service" value={form.service} onChange={handleChange}>
                      <option value="">— Select a service —</option>
                      <option>Marketing Strategy</option>
                      <option>Social Media Management</option>
                      <option>Paid Advertising (Google & Meta)</option>
                      <option>Content Creation & Production</option>
                      <option>Branding & Brand Positioning</option>
                      <option>Business Growth Consulting</option>
                      <option>Other</option>
                    </select>
                    {errors.service && <span className="form-error">{errors.service}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea className={`form-textarea ${errors.message ? 'error' : ''}`} name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your business and what you need..." rows={5} />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                  {status === 'error' && (
                    <div className="form-submit-error">
                      <i className="fas fa-exclamation-circle" />
                      Something went wrong. Please try again or contact us on WhatsApp.
                    </div>
                  )}
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={status === 'sending'}>
                    {status === 'sending'
                      ? <><span className="spinner" /> Sending...</>
                      : <><i className="fas fa-paper-plane" /> Send Message</>
                    }
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-cream">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-left reveal-left">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title">Frequently Asked<br /><em>Questions</em></h2>
              <p className="section-body">
                Can't find an answer? <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" style={{ color: 'var(--burgundy)', fontWeight: 600 }}>Chat with us on WhatsApp</a>.
              </p>
            </div>
            <div className="faq-right reveal-right">
              {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
