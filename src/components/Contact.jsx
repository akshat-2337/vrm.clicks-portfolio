import SplitText from './rb/SplitText';
import ShinyText from './rb/ShinyText';
import StarBorder from './rb/StarBorder';
import GlareHover from './rb/GlareHover';
import { ArrowUpRight, RawSvg, Reveal } from './ui';
import { CONTACT, ICONS } from '../data';

const LINES = [
  { text: 'Let’s create', cls: '' },
  { text: 'together.', cls: 'ln-red' }
];

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="eyebrow mono">
          05 <span className="sep">/</span> Contact
        </div>
        <h2 className="h-display contact-title">
          <span className="sr-only">Let’s create together.</span>
          {LINES.map(l => (
            <span key={l.text} className={`ln ${l.cls}`} aria-hidden="true">
              <SplitText text={l.text} tag="span" splitType="chars" effect="rise" mask delay={35} duration={1} rootMargin="-60px" />
            </span>
          ))}
        </h2>

        <p className="contact-sub">
          <ShinyText text="Available for shoots, films and edits." color="#97a2bd" shineColor="#ffffff" speed={3} />
        </p>

        <div className="contact-cta">
          <StarBorder
            as="a"
            href={`mailto:${CONTACT.email}?subject=Shoot%20enquiry`}
            color="#ff3a46"
            radius={999}
            thickness={2}
            duration={3.5}
            stars={2}
            glow={0.9}
            sparkle
            backgroundColor="#e5232f"
            textColor="#ffffff"
          >
            <span className="cta-inner">
              Get in touch <ArrowUpRight />
            </span>
          </StarBorder>
        </div>

        <Reveal className="contact-cards">
          <GlareHover
            background="#08122b"
            borderRadius="24px"
            borderColor="rgba(244,241,234,0.12)"
            glareColor="#ffffff"
            glareOpacity={0.22}
            className="contact-card-wrap"
          >
            <a className="contact-card" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              <RawSvg className="ic" html={`<svg viewBox="0 0 24 24" role="img" aria-label="Instagram">${ICONS.instagram}</svg>`} />
              <span>
                <small className="mono">Instagram</small>
                <strong>{CONTACT.handle}</strong>
              </span>
              <span className="go">
                <ArrowUpRight />
              </span>
            </a>
          </GlareHover>
          <GlareHover
            background="#08122b"
            borderRadius="24px"
            borderColor="rgba(244,241,234,0.12)"
            glareColor="#ffffff"
            glareOpacity={0.22}
            className="contact-card-wrap"
          >
            <a className="contact-card" href={`mailto:${CONTACT.email}`}>
              <RawSvg className="ic" html={`<svg viewBox="0 0 24 24" role="img" aria-label="Gmail">${ICONS.gmail}</svg>`} />
              <span>
                <small className="mono">Email</small>
                <strong>{CONTACT.email}</strong>
              </span>
              <span className="go">
                <ArrowUpRight />
              </span>
            </a>
          </GlareHover>
        </Reveal>
      </div>
    </section>
  );
}
