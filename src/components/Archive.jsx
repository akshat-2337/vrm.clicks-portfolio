import { useMemo, useState } from 'react';
import Masonry from './rb/Masonry';
import BlurText from './rb/BlurText';
import { useMediaQuery } from './ui';
import { ALBUMS, ALL_PHOTOS } from '../data';

export default function Archive({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const narrow = useMediaQuery('(max-width: 640px)');
  const mid = useMediaQuery('(max-width: 1100px)');

  const items = useMemo(
    () =>
      ALL_PHOTOS.filter(p => filter === 'all' || p.album === filter).map(p => ({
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
    [filter]
  );

  return (
    <section className="section archive" id="archive">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow mono">
              03 <span className="sep">/</span> Archive
            </div>
            <h2 className="h-display h-section">
              <BlurText tag="span" className="bt-line" text="Every" animateBy="words" direction="bottom" />
              <br />
              <span className="serif">frame.</span>
            </h2>
          </div>
          <p>All {ALL_PHOTOS.length} photographs from the four sets, in one wall. Click any frame to view it full-size.</p>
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
          columns={narrow ? 2 : mid ? 3 : 4}
          gap={narrow ? 8 : 14}
          radius={16}
          animateFrom="bottom"
          stagger={0.04}
          blurToFocus
          revealOnScroll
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
      </div>
    </section>
  );
}
