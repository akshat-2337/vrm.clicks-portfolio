import { useEffect, useRef, useState } from 'react';
import data from '../stats.json';
import { usePrefersReducedMotion } from './ui';

/* Numbers pulled from the Instagram profile. Update src/stats.json to refresh them. */

const fmt = n => Number(n).toLocaleString('en-IN');

/* Each digit flicks through random values, then settles one by one from left to right. */
function RollingNumber({ value, run, reduced }) {
  const final = fmt(value);
  const [text, setText] = useState(reduced ? final : final.replace(/\d/g, '0'));

  useEffect(() => {
    if (!run || reduced) return;
    const chars = final.split('');
    const digitIdx = chars.map((c, i) => (/\d/.test(c) ? i : -1)).filter(i => i >= 0);
    const base = 450;
    const step = 140;
    const start = performance.now();
    let raf;
    let last = 0;
    const tick = now => {
      const t = now - start;
      if (now - last > 45) {
        last = now;
        const out = chars.slice();
        digitIdx.forEach((i, k) => {
          if (t < base + k * step) out[i] = String(Math.floor(Math.random() * 10));
        });
        setText(out.join(''));
      }
      if (t < base + digitIdx.length * step) raf = requestAnimationFrame(tick);
      else setText(final);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, reduced, final]);

  return (
    <span className="stat-num" aria-label={final}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}

export default function Stats() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section stats" id="numbers" ref={ref}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="h-display h-section">By the numbers</h2>
        </div>

        <ul className="stats-grid">
          {/* An entry with "value": null stays hidden until a number is filled in. */}
          {data.stats.filter(s => s.value != null).map(s => (
            <li key={s.label} className="stat">
              <RollingNumber value={s.value} run={run} reduced={reduced} />
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
