import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Close } from './ui';
import { ALBUMS } from '../data';

/* Album viewer — keyboard (←/→/Esc), swipe, thumbnails, focus kept inside while open. */
export default function Lightbox({ state, onClose }) {
  return createPortal(
    <AnimatePresence>{state && <Viewer key="lb" album={state.album} start={state.k} onClose={onClose} />}</AnimatePresence>,
    document.body
  );
}

function Viewer({ album, start, onClose }) {
  const a = ALBUMS[album];
  const n = a.photos.length;
  const [[i, dir], setI] = useState([start, 0]);
  const rootRef = useRef(null);
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);
  const swipe = useRef({ x: null, dx: 0 });

  const show = useCallback(
    (k, d) => {
      setI([(k + n) % n, d]);
    },
    [n]
  );

  useEffect(() => {
    const last = document.activeElement;
    document.body.classList.add('lock');
    closeRef.current?.focus();
    return () => {
      document.body.classList.remove('lock');
      last?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') show(i - 1, -1);
      else if (e.key === 'ArrowRight') show(i + 1, 1);
      else if (e.key === 'Tab') {
        const f = rootRef.current.querySelectorAll('button');
        const first = f[0];
        const lastB = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          lastB.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastB) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [i, show, onClose]);

  useEffect(() => {
    thumbsRef.current?.children[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [i]);

  const p = a.photos[i];

  return (
    <motion.div
      ref={rootRef}
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={`${a.title} photo viewer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lb-bar">
        <div className="lb-title">
          <small className="mono">● Photography</small>
          <b>{a.title}</b>
        </div>
        <div className="lb-right">
          <span className="lb-count" aria-live="polite">
            {String(i + 1).padStart(2, '0')}
            <span> / {String(n).padStart(2, '0')}</span>
          </span>
          <button ref={closeRef} className="lb-btn" type="button" onClick={onClose} aria-label="Close viewer">
            <Close />
          </button>
        </div>
      </div>

      <div
        className="lb-stage"
        onClick={e => {
          if (e.target === e.currentTarget) onClose();
        }}
        onPointerDown={e => {
          if (e.target.closest('.lb-btn')) return;
          swipe.current = { x: e.clientX, dx: 0 };
        }}
        onPointerMove={e => {
          if (swipe.current.x !== null) swipe.current.dx = e.clientX - swipe.current.x;
        }}
        onPointerUp={() => {
          const s = swipe.current;
          if (s.x !== null && Math.abs(s.dx) > 50) show(s.dx < 0 ? i + 1 : i - 1, s.dx < 0 ? 1 : -1);
          s.x = null;
        }}
        onPointerCancel={() => (swipe.current.x = null)}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={p.src}
            src={p.src}
            alt={p.alt}
            draggable={false}
            custom={dir}
            variants={{
              enter: d => ({ opacity: 0, x: d * 80, scale: 0.97, filter: 'blur(8px)' }),
              center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
              exit: d => ({ opacity: 0, x: d * -80, scale: 0.97, filter: 'blur(8px)' })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <button className="lb-btn lb-prev" type="button" onClick={() => show(i - 1, -1)} aria-label="Previous photo">
          <ArrowLeft />
        </button>
        <button className="lb-btn lb-next" type="button" onClick={() => show(i + 1, 1)} aria-label="Next photo">
          <ArrowRight />
        </button>
      </div>

      <div className="lb-alt">{p.alt.split(' — ')[1] ?? p.alt}</div>

      <div className="lb-thumbs" ref={thumbsRef}>
        {a.photos.map((t, k) => (
          <button
            key={t.src}
            type="button"
            className={`lb-thumb ${k === i ? 'on' : ''}`}
            onClick={() => show(k, k > i ? 1 : -1)}
            aria-label={`Show photo ${k + 1} of ${n}`}
            aria-current={k === i || undefined}
          >
            <img src={t.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
