import { VIDEOS } from '../data';

/* Films: every entry in src/videos.json becomes one item here.
   Supported links: Instagram posts/reels, YouTube (watch, youtu.be, shorts), Vimeo,
   or a file you drop in public/videos/ (e.g. "/videos/my-film.mp4"). */

function parse(url) {
  let m = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/i);
  if (m) return { kind: 'instagram', permalink: `https://www.instagram.com/p/${m[1]}/` };
  m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  if (m) return { kind: 'frame', vertical: /shorts\//i.test(url), src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` };
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (m) return { kind: 'frame', vertical: false, src: `https://player.vimeo.com/video/${m[1]}?dnt=1` };
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { kind: 'file', src: url };
  return { kind: 'link', href: url };
}

/* Instagram won't play most posts inside other sites, so its embed shows a
   "View more on Instagram" box. Instead, show a cover tile that opens the post.
   Add "poster": "/videos/cover.jpg" to the entry in videos.json for a cover image. */
function InstagramTile({ permalink, title, poster }) {
  return (
    <a className="film-tile" href={permalink} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${title} on Instagram`}>
      {poster && <img src={poster} alt="" loading="lazy" />}
      <span className="film-play" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
        </svg>
      </span>
      <span className="film-tile-label mono">Watch on Instagram</span>
    </a>
  );
}

function Player({ video }) {
  const p = parse(video.url);
  if (p.kind === 'instagram') return <InstagramTile permalink={p.permalink} title={video.title} poster={video.poster} />;
  if (p.kind === 'frame')
    return (
      <div className={`film-frame ${p.vertical ? 'vertical' : ''}`}>
        <iframe
          src={p.src}
          title={video.title}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  if (p.kind === 'file')
    return (
      <div className="film-frame">
        <video src={p.src} controls preload="metadata" playsInline poster={video.poster} />
      </div>
    );
  return (
    <a className="btn btn-ghost" href={p.href} target="_blank" rel="noopener noreferrer">
      Watch {video.title}
    </a>
  );
}

export default function Films() {
  return (
    <section className="section films" id="films">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h-display h-section">Films</h2>
          <p>Trailers and event films, shot and cut for the screen you watch them on.</p>
        </div>

        <ul className="films-grid">
          {VIDEOS.map(v => (
            <li key={v.url} className="film">
              <Player video={v} />
              <h3>{v.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
