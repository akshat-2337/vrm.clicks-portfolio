import ScrollVelocity from './rb/ScrollVelocity';

export default function Tapes() {
  return (
    <section className="tapes" aria-label="Photography, videography, editing">
      <div className="tape tape-accent">
        <ScrollVelocity
          texts={['Photography   Videography   Editing   ']}
          velocity={60}
          numCopies={6}
          parallaxClassName="parallax"
          scrollerClassName="scroller"
        />
      </div>
      <div className="tape tape-dark">
        <ScrollVelocity
          texts={['Concerts   Stand-up   Portraits   Stage   ']}
          velocity={-50}
          numCopies={6}
          parallaxClassName="parallax"
          scrollerClassName="scroller"
        />
      </div>
    </section>
  );
}
