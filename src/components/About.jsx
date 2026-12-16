import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function About() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '0%']);

  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <div className="about-frame" ref={frameRef}>
            <motion.img src="/photos/about.jpg" alt="Akshat holding a camera rig at sunset, in blocky pixel-art style" style={{ y }} />
          </div>
          <div className="about-sticker" aria-hidden="true">
            Kolkata to Bangalore
          </div>
        </div>

        <div className="about-copy">
          <h2 className="h-display h-section">Behind the lens</h2>

          <p className="about-intro">
            Hi, I’m Akshat, a 19-year-old photographer, videographer and video editor. Originally from Kolkata, I now live in
            Bangalore, where I’m pursuing my undergraduate degree.
          </p>

          <p className="about-lede">
            I work across <b>photography</b>, <b>videography</b> and <b>video editing</b>, from the first frame to the final
            cut. Gigs, stand-up sets, artist portraits and event films: I handle the shoot and the edit, so what you get back
            already feels finished.
          </p>
        </div>
      </div>
    </section>
  );
}
