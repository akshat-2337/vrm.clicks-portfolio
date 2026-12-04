import { useState } from 'react';
import SpotlightCard from './rb/SpotlightCard';
import BlurText from './rb/BlurText';
import { RawSvg, Reveal } from './ui';
import { TOOLS } from '../data';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'photo', label: 'Photo' },
  { id: 'video', label: 'Video' },
  { id: 'design', label: 'Design' }
];

export default function Tools() {
  const [f, setF] = useState('all');
  return (
    <section className="section tools" id="tools">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow mono">
              04 <span className="sep">/</span> Tools
            </div>
            <h2 className="h-display h-section">
              <BlurText tag="span" className="bt-line" text="The" animateBy="words" direction="bottom" />{' '}
              <span className="serif">toolkit.</span>
            </h2>
          </div>
          <p>Light, compact, fast-glass gear for low-light stages — and the software that turns a night of RAWs into a finished set.</p>
        </div>

        <div className="chips" role="group" aria-label="Filter tools">
          {FILTERS.map(x => (
            <button key={x.id} className="chip" type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
              {x.label}
            </button>
          ))}
        </div>

        <div className={`tools-grid ${f !== 'all' ? 'filtered' : ''}`}>
          {TOOLS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 70}>
              <SpotlightCard
                className={`tool-card ${f !== 'all' && t.cats.includes(f) ? 'hit' : ''}`}
                spotlightColor="rgba(229, 35, 47, 0.55)"
                intensity={0.35}
                spotlightSize={280}
                borderGlow={0.9}
              >
                <div className="tool-top">
                  <RawSvg className={`tool-ic ${t.ic}`} html={t.svg} />
                  <span className="tool-idx mono">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{t.name}</h3>
                <div className="cat mono">{t.label}</div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
