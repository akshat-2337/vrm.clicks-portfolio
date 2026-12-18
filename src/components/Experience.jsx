import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import data from '../experience.json';
import { usePrefersReducedMotion } from './ui';

/* Roles live in src/experience.json, newest first. "end": null marks an ongoing role. */

const ROLES = data.roles;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = s => {
  const [m, y] = s.split(' ');
  return { m: MONTHS.indexOf(m), y: Number(y) };
};

/* Inclusive month count, the way a CV reads it: Apr 2021 to Apr 2022 is 1 yr 1 mo. */
function duration(start, end) {
  const a = parse(start);
  const now = new Date();
  const b = end ? parse(end) : { m: now.getMonth(), y: now.getFullYear() };
  const months = Math.max(1, (b.y - a.y) * 12 + (b.m - a.m) + 1);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}

const pad = n => String(n).padStart(2, '0');

/* The sticky year: each digit that changes rolls in from above or below depending on scroll direction. */
function RollingYear({ year, dir, reduced }) {
  return (
    <span className="xp-year-num" aria-hidden="true">
      {String(year)
        .split('')
        .map((d, i) => (
          <span className="xp-digit" key={i}>
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.span
                key={d}
                custom={dir}
                initial={reduced ? false : { y: dir > 0 ? '100%' : '-100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { y: dir > 0 ? '-100%' : '100%', opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
              >
                {d}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
    </span>
  );
}

const listV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } }
};
const pointV = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function Experience() {
  const reduced = usePrefersReducedMotion();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const prev = useRef(0);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 55%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const headTop = useTransform(fill, v => `${v * 100}%`);

  // Whichever card crosses the middle of the screen drives the sticky year and the lit nodes.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll('.xp-item');
    if (!items?.length) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const i = Number(e.target.dataset.i);
          setDir(i >= prev.current ? 1 : -1);
          prev.current = i;
          setActive(i);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const year = parse(ROLES[active].start).y;

  return (
    <section className="section experience" id="experience">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h-display h-section">Experience</h2>
          <p>From a school camera club in 2021 to leading creative teams at clubs, fests and conferences today.</p>
        </div>

        <div className="xp">
          <aside className="xp-aside" aria-hidden="true">
            <div className="xp-sticky">
              <span className="mono xp-aside-label">Year</span>
              <RollingYear year={year} dir={dir} reduced={reduced} />
              <span className="mono xp-count">
                <span className="xp-count-now">{pad(active + 1)}</span> / {pad(ROLES.length)}
              </span>
              <span className="xp-aside-role">{ROLES[active].org}</span>
            </div>
          </aside>

          <ol className="xp-list" ref={listRef}>
            <span className="xp-rail" aria-hidden="true">
              <motion.span className="xp-rail-fill" style={{ scaleY: reduced ? 1 : fill }} />
              {!reduced && <motion.span className="xp-rail-head" style={{ top: headTop }} />}
            </span>

            {ROLES.map((r, i) => {
              const ongoing = r.end == null;
              const state = i === active ? 'is-active' : i < active ? 'is-past' : '';
              return (
                <motion.li
                  key={`${r.role}-${r.org}-${r.start}`}
                  className={`xp-item ${state}`}
                  data-i={i}
                  initial={reduced ? false : { opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="xp-node" aria-hidden="true" />

                  <article className="xp-card">
                    <header className="xp-meta">
                      <time className="mono xp-date">
                        {r.start} — {ongoing ? 'Present' : r.end}
                      </time>
                      <span className="mono xp-dur">{duration(r.start, r.end)}</span>
                      {ongoing && (
                        <span className="mono xp-rec">
                          <i aria-hidden="true" />
                          Ongoing
                        </span>
                      )}
                    </header>

                    <h3 className="xp-role">{r.role}</h3>
                    <p className="xp-org">{r.org}</p>

                    {r.points.length > 0 && (
                      <motion.ul
                        className="xp-points"
                        variants={reduced ? undefined : listV}
                        initial={reduced ? false : 'hidden'}
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                      >
                        {r.points.map(p => (
                          <motion.li key={p} variants={reduced ? undefined : pointV}>
                            {p}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
