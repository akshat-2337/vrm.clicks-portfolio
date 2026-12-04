import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import ScrollReveal from './rb/ScrollReveal';
import CountUp from './rb/CountUp';
import BlurText from './rb/BlurText';
import { Reveal } from './ui';
import { ALBUMS, TOTAL_PHOTOS } from '../data';

const STATS = [
  { to: 19, suffix: '', label: 'Years old' },
  { to: ALBUMS.length, suffix: '', label: 'Live shows in this folio' },
  { to: TOTAL_PHOTOS, suffix: '', label: 'Frames selected' },
  { to: 3, suffix: '', label: 'Crafts — shoot, film, cut' }
];

export default function About() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '0%']);

  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <Reveal className="about-frame" ref={frameRef}>
            <motion.img src="/photos/about.jpg" alt="Akshat shooting a live set from the crowd" style={{ y }} />
            <div className="tag mono">
              <span>Fig. 01</span>
              <span>On the floor, mid-set</span>
            </div>
          </Reveal>
          <div className="about-sticker" aria-hidden="true">
            Kolkata <em>→</em> Bangalore
          </div>
        </div>

        <div className="about-copy">
          <div className="eyebrow mono">
            01 <span className="sep">/</span> About
          </div>
          <h2 className="h-display h-section">
            <BlurText tag="span" className="bt-line" text="Behind the" animateBy="words" direction="bottom" delay={120} />
            <br />
            <span className="serif">lens.</span>
          </h2>

          <ScrollReveal tag="p" baseOpacity={0.12} enableBlur baseRotation={2} blurStrength={6}>
            Hi, I’m Akshat, a 19-year-old photographer, videographer and video editor. Originally from Kolkata, I now live in
            Bangalore, where I’m pursuing my undergraduate degree.
          </ScrollReveal>

          <Reveal as="p" className="about-lede">
            I’m experienced in <b>photography</b>, <b>videography</b> and <b>video editing</b> — from the first frame to the
            final cut. Gigs, stand-up sets, artist portraits and event films: I handle the shoot and the edit, so what you
            get back already feels finished.
          </Reveal>

          <Reveal className="chips" delay={100}>
            {['Photography', 'Videography', 'Editing'].map(s => (
              <span key={s} className="chip" style={{ cursor: 'default' }}>
                {s}
              </span>
            ))}
          </Reveal>

          <Reveal className="stats" delay={150}>
            {STATS.map(s => (
              <div className="stat" key={s.label}>
                <div className="num">
                  <CountUp to={s.to} duration={2.2} />
                  <i>.</i>
                </div>
                <div className="lbl mono">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
