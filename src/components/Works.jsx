import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import BlurText from './rb/BlurText';
import { ArrowLeft, ArrowRight, ArrowUpRight, Reveal } from './ui';
import { ALBUMS } from '../data';

const INTERVAL = 4800;
const N = ALBUMS.length;
const pad = n => String(n).padStart(2, '0');

/* Slideshow — same behaviour as the original site: autoplay every 4.8s while in view,
   pauses on hover / when the viewer is open / when the tab is hidden, swipe to change,
   dots to jump, and a clone of the first slide so the loop never rewinds. */
export default function Works({ onOpen, paused }) {
  const [idx, setIdx] = useState(0);
  const [anim, setAnim] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [docHidden, setDocHidden] = useState(false);
  const viewRef = useRef(null);
  const drag = useRef({ x: null, dx: 0, moved: false });

  const playing = visible && !hover && !paused && !docHidden;
  const current = idx % N;

  const go = useCallback(k => {
    setAnim(true);
    setIdx(k);
  }, []);
  const next = useCallback(() => {
    setAnim(true);
    setIdx(i => (i >= N ? 1 : i + 1));
  }, []);
  const idxRef = useRef(0);
  idxRef.current = idx;
  const prev = useCallback(() => {
    const i = idxRef.current;
    if (i === 0) {
      // jump to the clone without animating, then step back on the next frame
      setAnim(false);
      setIdx(N);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnim(true);
          setIdx(N - 1);
        })
      );
      return;
    }
    setAnim(true);
    setIdx(i - 1);
  }, []);

  // autoplay; restarting the interval whenever idx changes keeps timing in step with the progress bar
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(next, INTERVAL);
    return () => clearTimeout(t);
  }, [playing, idx, next]);

  useEffect(() => {
    const el = viewRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const onTransitionEnd = e => {
    if (e.target !== e.currentTarget) return;
    if (idx === N) {
      setAnim(false);
      setIdx(0);
    }
  };

  useEffect(() => {
    if (anim) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)));
    return () => cancelAnimationFrame(r);
  }, [anim]);

  // swipe
  const onPointerDown = e => {
    drag.current = { x: e.clientX, dx: 0, moved: false };
  };
  const onPointerMove = e => {
    const d = drag.current;
    if (d.x === null) return;
    d.dx = e.clientX - d.x;
    if (Math.abs(d.dx) > 8) d.moved = true;
  };
  const onPointerEnd = () => {
    const d = drag.current;
    if (d.x === null) return;
    if (Math.abs(d.dx) > 50) (d.dx < 0 ? next : prev)();
    d.x = null;
    setTimeout(() => {
      d.moved = false;
    }, 50);
  };

  const slides = [...ALBUMS, ALBUMS[0]];

  return (
    <section className="section works" id="works">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow mono">
              02 <span className="sep">/</span> Works
            </div>
            <h2 className="h-display h-section">
              <BlurText tag="span" className="bt-line" text="Selected" animateBy="words" direction="bottom" />
              <br />
              <span className="serif">work.</span>
            </h2>
          </div>
          <div className="wk-head-right">
            <div className="wk-count" aria-live="polite">
              {pad(current + 1)}
              <span> / {pad(N)}</span>
            </div>
            <button className="arrow-btn" type="button" onClick={prev} aria-label="Previous album">
              <ArrowLeft />
            </button>
            <button className="arrow-btn" type="button" onClick={next} aria-label="Next album">
              <ArrowRight />
            </button>
          </div>
        </div>

        <Reveal>
          <div
            className="wk-view"
            ref={viewRef}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => {
              setHover(false);
              onPointerEnd();
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div
              className="wk-track"
              style={{ transform: `translateX(${-100 * idx}%)`, transition: anim ? undefined : 'none' }}
              onTransitionEnd={onTransitionEnd}
            >
              {slides.map((a, i) => {
                const clone = i === N;
                const on = i === idx || (clone && idx === N) || (i === 0 && idx === N);
                return (
                  <div
                    key={clone ? 'clone' : a.slug}
                    className={`wk-slide ${on ? 'on' : ''}`}
                    role={clone ? undefined : 'button'}
                    tabIndex={clone ? -1 : 0}
                    aria-hidden={clone || undefined}
                    aria-label={clone ? undefined : `Open ${a.title} photo album`}
                    onClick={() => {
                      if (!drag.current.moved) onOpen(a.index, 0);
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpen(a.index, 0);
                      }
                    }}
                  >
                    <img
                      src={a.coverSrc}
                      alt=""
                      draggable={false}
                      style={{ objectPosition: a.coverPosition }}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="wk-num" aria-hidden="true">
                      {pad(a.index + 1)}
                    </div>
                    <span className="wk-badge mono">{a.photos.length} photos</span>
                    <div className="wk-cap">
                      <div>
                        <div className="meta mono">
                          <span className="r">● Photography</span>
                          <span>{a.year}</span>
                          <span>{a.city}</span>
                        </div>
                        <h3>{a.artist}</h3>
                        <div className="where">({a.year}–{a.city})</div>
                      </div>
                      <span className="btn btn-red" aria-hidden="true">
                        Open album <ArrowRight />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="wk-progress" style={{ '--n': N, '--dur': `${INTERVAL}ms` }} role="tablist" aria-label="Choose album">
            {ALBUMS.map((a, k) => (
              <button
                key={a.slug}
                type="button"
                role="tab"
                aria-selected={k === current}
                aria-label={`Show album ${k + 1} of ${N}: ${a.artist}`}
                className={`wk-dot ${k === current ? 'on' : ''} ${playing ? 'playing' : ''}`}
                onClick={() => go(k)}
              >
                <span className="bar">
                  <i key={`${k}-${idx}-${playing}`} />
                </span>
                <span className="t mono">
                  {pad(k + 1)} — {a.artist}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Setlist onOpen={onOpen} />
      </div>
    </section>
  );
}

function Setlist({ onOpen }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 26 });
  const y = useSpring(my, { stiffness: 260, damping: 26 });

  return (
    <div
      className="setlist"
      onPointerMove={e => {
        mx.set(e.clientX + 24);
        my.set(e.clientY - 140);
      }}
      onPointerLeave={() => setHoverIdx(null)}
    >
      <div className="setlist-head mono">
        <span>The setlist</span>
        <span>Tap a show to open the album</span>
      </div>
      {ALBUMS.map((a, i) => (
        <Reveal key={a.slug} delay={i * 70}>
          <button className="set-row" type="button" onClick={() => onOpen(i, 0)} onPointerEnter={() => setHoverIdx(i)}>
            <span className="n">{pad(i + 1)}</span>
            <span className="name">{a.artist}</span>
            <span className="info mono">
              {a.photos.length} photos · {a.year} · {a.city}
            </span>
            <span className="go">
              <ArrowUpRight />
            </span>
          </button>
        </Reveal>
      ))}
      <AnimatePresence>
        {hoverIdx !== null && (
          <motion.div
            className="set-thumb"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            exit={{ opacity: 0, scale: 0.7, rotate: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={hoverIdx}
                src={ALBUMS[hoverIdx].coverSrc}
                alt=""
                style={{ objectPosition: ALBUMS[hoverIdx].coverPosition }}
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
