import { Link } from 'react-router-dom';
import { SITE, NAV_LINKS } from '../../data/siteData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo-wrap">
              <img src="/images/jwils-logo.png" alt="Jwils Strategy Consult" className="footer-logo" />
              <span className="footer-brand-name">{SITE.name}</span>
            </Link>
            <p className="footer-tagline">"Building brands, shaping futures."</p>
            <div className="footer-socials">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href={SITE.linkedin}  target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href={SITE.youtube}   target="_blank" rel="noreferrer" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              <a href={SITE.tiktok}    target="_blank" rel="noreferrer" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
              <a href={SITE.facebook}  target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h5>Quick Links</h5>
            {NAV_LINKS.map(link => (
              <Link key={link.path} to={link.path}>{link.label}</Link>
            ))}
          </div>

          {/* Services */}
          <div className="footer-col">
            <h5>Services</h5>
            <Link to="/services">Marketing Strategy</Link>
            <Link to="/services">Social Media Management</Link>
            <Link to="/services">Paid Advertising</Link>
            <Link to="/services">Content Creation</Link>
            <Link to="/services">Branding</Link>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h5>Contact</h5>
            <a href={`mailto:${SITE.email}`}><i className="fas fa-envelope" /> {SITE.email}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer"><i className="fab fa-whatsapp" /> {SITE.phone}</a>
            <span><i className="fas fa-map-marker-alt" /> {SITE.location}</span>
            <Link to="/book" className="btn btn-gold btn-sm footer-cta">Book a Strategy Call</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>
            Built by <a href="https://wa.link/tzrbt8" target="_blank" rel="noreferrer">Spotless Tech</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
