# vrm.clicks — portfolio (revamp)

React + Vite rebuild of https://vrmclicks-portfolio.vercel.app/ in a yellow and black palette.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ — deploy to Vercel as before
```

## What's where

- `public/photos/` — the 35 original photos, extracted byte-for-byte from the old site (4 albums + the About image).
- `src/albums.json` — album titles, cover choices and alt text, carried over from the old site.
- `src/components/` — page sections (`Hero`, `Tapes`, `About`, `Works` slideshow + setlist, `Archive`, `Tools`, `Contact`, `Footer`, `Lightbox`, `Intro`).
- `src/components/rb/` — React Bits components, pulled from the official registry (reactbits.dev/r): LightRays, SplitText, BlurText, RotatingText, CircularText, CardSwap, ScrollVelocity, ScrollReveal, CountUp, Masonry, SpotlightCard, StarBorder, GlareHover, ShinyText, DecryptedText, Magnet, ClickSpark, Noise. `BlurText` and `ScrollReveal` gained an optional `tag` prop so they can sit inside headings.

Fonts: Anton (display), Manrope (body), JetBrains Mono (labels).

## Adding a video

Add an entry to `src/videos.json`. It shows up in the Films section, in the order listed:

```json
{ "title": "PCB Trailer 2026-27", "url": "https://www.instagram.com/p/DdWbixGPpNQ/" }
```

Instagram links show as a cover tile that opens the post on Instagram, because Instagram blocks most videos from playing on other sites; add `"poster": "/videos/cover.jpg"` for a cover image. `url` can be an Instagram post or reel, a YouTube link (watch, youtu.be or shorts), a Vimeo link, or a video file you put in `public/videos/` (for example `"/videos/my-film.mp4"`, with an optional `"poster": "/videos/my-film.jpg"`).

## Updating the Instagram numbers

The "By the numbers" section reads `src/stats.json`. It shows Views, Likes and Followers. Update each `value` from the Instagram profile or Insights; an entry with `"value": null` stays hidden. On scroll, the digits roll through random values and settle on the real number.
