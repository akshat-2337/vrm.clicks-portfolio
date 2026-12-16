import { useState } from 'react';
import { RawSvg } from './ui';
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
          <h2 className="h-display h-section">The kit</h2>
          <p>Light, compact gear with fast glass for low-light stages, and the software that turns a night of RAWs into a finished set.</p>
        </div>

        <div className="chips" role="group" aria-label="Filter tools">
          {FILTERS.map(x => (
            <button key={x.id} className="chip" type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
              {x.label}
            </button>
          ))}
        </div>

        <ul className={`tools-list ${f !== 'all' ? 'filtered' : ''}`}>
          {TOOLS.map(t => (
            <li key={t.name} className={`tool-row ${f !== 'all' && t.cats.includes(f) ? 'hit' : ''}`}>
              <RawSvg className={`tool-ic ${t.ic}`} html={t.svg} />
              <h3>{t.name}</h3>
              <span className="cat mono">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
