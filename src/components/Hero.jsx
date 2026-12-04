import SplitText from './rb/SplitText';
import LightRays from './rb/LightRays';
import CardSwap, { Card } from './rb/CardSwap';
import CircularText from './rb/CircularText';
import RotatingText from './rb/RotatingText';
import Magnet from './rb/Magnet';
import { ArrowRight, ArrowUpRight, useMediaQuery } from './ui';
import { ALBUMS, TOTAL_PHOTOS } from '../data';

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
  { text: 'moment.', cls: 'ln-red' }
];

export default function Hero({ ready, onOpen }) {
  const small = useMediaQuery('(max-width: 560px)');
  const mid = useMediaQuery('(max-width: 980px)');
  const cardW = small ? 230 : mid ? 280 : 330;
  const cardH = small ? 300 : mid ? 360 : 440;

  return (
    <header className="hero" id="top">
      <div className="hero-rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ff2a36"
          raysSpeed={0.9}
          lightSpread={0.9}
          rayLength={2.4}
          rayDensity={1.2}
          glow={0.7}
          haze={0.3}
          intensity={1.1}
          pulsating
          followMouse
          mouseInfluence={0.12}
          noiseAmount={0.05}
          distortion={0.04}
        />
      </div>
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="vf" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <div className="vf-rec mono">
          <b /> Rec
        </div>
        <div className="vf-meta mono">
          <span>ISO 3200</span>
          <span>f/2.8</span>
          <span>1/250</span>
          <span>17–70mm</span>
        </div>
        <div className="vf-foot mono">
          <span className="hide-sm">Bengaluru, IN · 12.97° N</span>
          <span>
            {TOTAL_PHOTOS} frames · {ALBUMS.length} shows
          </span>
        </div>
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker mono">
            <span className="tag">Open for bookings</span>
            Photo · Film · Edit
          </div>

          <h1 className="hero-title">
            <span className="sr-only">Framing the live moment.</span>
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
            <span className="rt-pill">
            <RotatingText
              texts={['Live music', 'Stand-up', 'Stage nights', 'Films']}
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
            I’m <strong>Akshat</strong> — a photographer, videographer and editor in Bengaluru. I chase stage light, haze and
            the half-second where a show peaks, then cut it into something you’ll want to post twice.
          </p>

          <div className="hero-ctas">
            <Magnet padding={50} magnetStrength={5}>
              <a className="btn btn-red" href="#works">
                View the work <ArrowRight />
              </a>
            </Magnet>
            <Magnet padding={50} magnetStrength={5}>
              <a className="btn btn-ghost" href="#contact">
                Let’s talk <ArrowRight />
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
            cardRadius={22}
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
                  <span className="mono">2026</span>
                </div>
              </Card>
            ))}
          </CardSwap>

          <a className="hero-badge" href="#contact" aria-label="Available for shoots — get in touch">
            <CircularText
              text="AVAILABLE FOR SHOOTS ✦ BENGALURU ✦ "
              size={small ? 112 : 150}
              fontSize={small ? 10 : 12.5}
              fontWeight={700}
              letterSpacing={1}
              spinDuration={16}
              onHover="speedUp"
              color="#ffffff"
            >
              <ArrowUpRight className="arrow" />
            </CircularText>
          </a>
        </div>
      </div>
    </header>
  );
}
