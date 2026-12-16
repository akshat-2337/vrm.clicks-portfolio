import SplitText from './rb/SplitText';
import CardSwap, { Card } from './rb/CardSwap';
import RotatingText from './rb/RotatingText';
import Magnet from './rb/Magnet';
import { useMediaQuery } from './ui';
import { ALBUMS } from '../data';

// a portrait from each set for the swapping stack
const HERO_CARDS = [
  { album: 3, k: 0 },
  { album: 1, k: 6 },
  { album: 2, k: 2 },
  { album: 0, k: 4 },
  { album: 1, k: 2 }
].map(({ album, k }) => ({ ...ALBUMS[album].photos[k], artist: ALBUMS[album].artist }));

const LINES = [
  { text: 'Framing', cls: '' },
  { text: 'the live', cls: 'ln-outline' },
  { text: 'moment', cls: 'ln-accent' }
];

export default function Hero({ ready, onOpen }) {
  const small = useMediaQuery('(max-width: 560px)');
  const mid = useMediaQuery('(max-width: 980px)');
  const cardW = small ? 230 : mid ? 280 : 330;
  const cardH = small ? 300 : mid ? 360 : 440;

  return (
    <header className="hero" id="top">
      <div className="vf" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="sr-only">Framing the live moment</span>
            {LINES.map(l => (
              <span key={l.text} className={`ln ${l.cls}`} aria-hidden="true">
                {ready ? (
                  <SplitText
                    text={l.text}
                    tag="span"
                    textAlign="left"
                    splitType="chars"
                    effect="rise"
                    mask
                    trigger="load"
                    delay={45}
                    duration={1.1}
                    staggerFrom="start"
                  />
                ) : (
                  <span style={{ visibility: 'hidden' }}>{l.text}</span>
                )}
              </span>
            ))}
          </h1>

          <div className="hero-rotate" aria-label="Shooting live music, stand-up, stage nights and films">
            <span aria-hidden="true">Shooting</span>
            <span className="rt-word">
              <RotatingText
                texts={['live music', 'stand-up', 'stage nights', 'films']}
                mainClassName="rt"
                effect="slide"
                staggerFrom="last"
                staggerDuration={0.025}
                splitBy="characters"
                rotationInterval={2200}
                aria-hidden="true"
              />
            </span>
          </div>

          <p className="hero-sub">
            I’m <strong>Akshat</strong>, a photographer, videographer and editor in Bengaluru. I chase stage light, haze and
            the half-second where a show peaks, then cut it into something you’ll want to post twice.
          </p>

          <div className="hero-ctas">
            <Magnet padding={50} magnetStrength={5}>
              <a className="btn btn-accent" href="#works">
                View the work
              </a>
            </Magnet>
            <Magnet padding={50} magnetStrength={5}>
              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
            </Magnet>
          </div>
        </div>

        <div className="hero-visual">
          <CardSwap
            width={cardW}
            height={cardH}
            cardDistance={small ? 34 : 52}
            verticalDistance={small ? 40 : 58}
            delay={3600}
            skewAmount={5}
            pauseOnHover
            cardRadius={6}
            onCardClick={i => {
              const c = HERO_CARDS[i];
              onOpen(c.album, c.k);
            }}
          >
            {HERO_CARDS.map(c => (
              <Card key={c.src} customClass="hero-card">
                <img src={c.src} alt={c.alt} draggable={false} />
                <div className="cap">
                  <b>{c.artist}</b>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </header>
  );
}
