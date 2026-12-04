import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import DecryptedText from './rb/DecryptedText';
import Magnet from './rb/Magnet';
import { ArrowRight } from './ui';
import { CONTACT } from '../data';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'archive', label: 'Archive' },
  { id: 'tools', label: 'Kit' },
  { id: 'contact', label: 'Contact' }
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = LINKS.map(l => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('lock', open);
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} aria-label="Primary">
        <div className="nav-bar">
          <a className="logo" href="#top" aria-label="vrm.clicks — back to top" onClick={() => setOpen(false)}>
            VRM<span className="dot">.</span>CLICKS
            <span className="logo-rec" aria-hidden="true" />
          </a>
          <ul className="nav-links">
            {LINKS.map(l => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
                  <DecryptedText
                    text={l.label}
                    animateOn="hover"
                    speed={40}
                    maxIterations={8}
                    sequential
                    characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*"
                  />
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <Magnet padding={40} magnetStrength={4}>
              <a className="btn btn-red" href={`mailto:${CONTACT.email}?subject=Shoot%20enquiry`}>
                Get in touch <ArrowRight />
              </a>
            </Magnet>
          </div>
          <button
            className="nav-burger"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mmenu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {LINKS.map((l, i) => (
                <li key={l.id}>
                  <motion.a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.06 }}
                  >
                    {l.label}
                    <small>0{i + 1}</small>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mmenu-foot mono">
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                {CONTACT.handle}
              </a>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
