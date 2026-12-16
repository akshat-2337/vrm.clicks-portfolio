import { RawSvg } from './ui';
import { CONTACT, ICONS } from '../data';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2 className="h-display contact-title">
          Let’s work <span className="ln-accent">together</span>
        </h2>

        <p className="contact-sub">Available for shoots, films and edits in Bengaluru and beyond.</p>

        <div className="contact-cta">
          <a className="btn btn-accent btn-lg" href={`mailto:${CONTACT.email}?subject=Shoot%20enquiry`}>
            Get in touch
          </a>
        </div>

        <ul className="contact-links">
          <li>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              <RawSvg className="ic" html={`<svg viewBox="0 0 24 24" role="img" aria-label="Instagram">${ICONS.instagram}</svg>`} />
              <span className="mono">Instagram</span>
              <strong>{CONTACT.handle}</strong>
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`}>
              <RawSvg className="ic" html={`<svg viewBox="0 0 24 24" role="img" aria-label="Gmail">${ICONS.gmail}</svg>`} />
              <span className="mono">Email</span>
              <strong>{CONTACT.email}</strong>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
