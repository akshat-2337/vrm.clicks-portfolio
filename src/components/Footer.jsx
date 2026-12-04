import { CONTACT } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row mono">
        <span>© 2026 vrm.clicks — Akshat</span>
        <div className="footer-links">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={`mailto:${CONTACT.email}`}>Email</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">
        VRM<span className="dot">.</span>CLICKS
      </div>
    </footer>
  );
}
