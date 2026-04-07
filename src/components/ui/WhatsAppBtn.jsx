import { SITE } from '../../data/siteData';
import './WhatsAppBtn.css';

export default function WhatsAppBtn() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=Hello%20Jwils%20Strategy%20Consult%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`}
      className="wa-btn"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp" />
      <span className="wa-tooltip">Chat with us</span>
    </a>
  );
}
