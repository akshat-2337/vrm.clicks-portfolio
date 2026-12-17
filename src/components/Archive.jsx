import { useMemo, useRef, useState } from 'react';
import Masonry from './rb/Masonry';
import { useMediaQuery } from './ui';
import { ALBUMS, ALL_PHOTOS } from '../data';

// Fisher-Yates shuffle, so the wall comes up in a new order on every visit.
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Archive({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [photos] = useState(() => shuffle(ALL_PHOTOS));
  const sectionRef = useRef(null);
  const narrow = useMediaQuery('(max-width: 640px)');
  const mid = useMediaQuery('(max-width: 1100px)');
  const columns = narrow ? 2 : mid ? 3 : 4;
  const collapsedCount = columns * 3;

  const all = useMemo(
    () =>
      photos.filter(p => filter === 'all' || p.album === filter).map(p => ({
        id: p.src,
        img: p.src,
        width: p.w,
        height: p.h,
        title: ALBUMS[p.album].artist,
        description: p.alt.split(' — ')[1] ?? '',
        alt: p.alt,
        album: p.album,
        k: p.k
      })),
    [photos, filter]
  );
  const canCollapse = all.length > collapsedCount;
  const items = expanded || !canCollapse ? all : all.slice(0, collapsedCount);

  const toggle = () => {
    if (expanded) {
      setExpanded(false);
      // bring the wall's top back into view so the reader isn't left far below it
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setExpanded(true);
    }
  };

  return (
    <section className="section archive" id="archive" ref={sectionRef}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="h-display h-section">The archive</h2>
          <p>All {ALL_PHOTOS.length} photographs from {ALBUMS.length} shows on one wall. Click any frame to view it full-size.</p>
        </div>

        <div className="chips" role="group" aria-label="Filter photos by show">
          <button className="chip" type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All <sup>{ALL_PHOTOS.length}</sup>
          </button>
          {ALBUMS.map((a, i) => (
            <button key={a.slug} className="chip" type="button" aria-pressed={filter === i} onClick={() => setFilter(i)}>
              {a.artist} <sup>{a.photos.length}</sup>
            </button>
          ))}
        </div>

        <Masonry
          items={items}
          columns={columns}
          gap={narrow ? 8 : 14}
          radius={4}
          animateFrom="none"
          blurToFocus={false}
          revealOnScroll={false}
          hoverEffect="zoom"
          captions="hover"
          parallax={0.06}
          lightbox={false}
          draggable={false}
          onItemClick={(item, _i, e) => {
            e?.preventDefault?.();
            onOpen(item.album, item.k);
          }}
        />

        {canCollapse && (
          <div className={`archive-more ${expanded ? '' : 'collapsed'}`}>
            <button className="btn btn-ghost" type="button" aria-expanded={expanded} onClick={toggle}>
              {expanded ? 'See less' : `See more (${all.length - collapsedCount})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
