import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const LETTERS = ['V', 'R', 'M', '.', 'C', 'L', 'I', 'C', 'K', 'S'];
const EASE = [0.76, 0, 0.24, 1];

/** Short shutter-style intro: letters rise, a counter runs to 100, then two panels wipe up. */
export default function Intro({ onReveal, onDone }) {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const finished = useRef(false);
  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    document.body.classList.remove('lock');
    onDone?.();
  };

  useEffect(() => {
    document.body.classList.add('lock');
    const start = performance.now();
    const total = 1500;
    let raf;
    let ended = false;
    const timers = [];
    const end = () => {
      if (ended) return;
      ended = true;
      setCount(100);
      timers.push(
        setTimeout(() => {
          setShow(false);
          timers.push(setTimeout(() => onReveal?.(), 350));
          // failsafe: never leave the page covered if the exit animation is throttled (background tab etc.)
          timers.push(setTimeout(finish, 2600));
        }, 250)
      );
    };
    const tick = now => {
      const t = Math.min(1, (now - start) / total);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else end();
    };
    raf = requestAnimationFrame(tick);
    timers.push(setTimeout(end, total + 600));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence
      onExitComplete={finish}
    >
      {show && (
        <motion.div key="intro-wrap" exit={{ opacity: 1 }} transition={{ duration: 1.25 }}>
          <motion.div
            className="intro-red"
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          />
          <motion.div
            className="intro"
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, ease: EASE }}
            aria-hidden="true"
          >
            <div className="intro-logo">
              {LETTERS.map((l, i) => (
                <motion.span
                  key={i}
                  className={l === '.' ? 'dot' : ''}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.045 }}
                >
                  {l}
                </motion.span>
              ))}
            </div>
            <div className="intro-meta mono">Photography · Videography · Editing</div>
            <div className="intro-count">{String(count).padStart(3, '0')}</div>
            <div className="intro-bar" style={{ width: `${count}%` }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
