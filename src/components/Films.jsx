import { useEffect, useRef } from 'react';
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

let igScript;
function loadInstagram() {
  if (window.instgrm) return Promise.resolve(window.instgrm);
  if (!igScript) {
    igScript = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://www.instagram.com/embed.js';
      s.async = true;
      s.onload = () => resolve(window.instgrm);
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }
  return igScript;
}

function InstagramEmbed({ permalink, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    // Instagram's script swaps this markup for a self-sizing iframe, so React doesn't own it.
    const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
    el.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${esc(permalink)}" data-instgrm-version="14"><a href="${esc(permalink)}" target="_blank" rel="noopener noreferrer">Watch ${esc(title)} on Instagram</a></blockquote>`;
    let alive = true;
    loadInstagram()
      .then(ig => alive && ig?.Embeds.process())
      .catch(() => {});
    return () => {
      alive = false;
      el.innerHTML = '';
    };
  }, [permalink, title]);
  return <div className="film-ig" ref={ref} />;
}

function Player({ video }) {
  const p = parse(video.url);
  if (p.kind === 'instagram') return <InstagramEmbed permalink={p.permalink} title={video.title} />;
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
