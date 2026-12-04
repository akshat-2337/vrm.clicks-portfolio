# vrm.clicks — portfolio (revamp)

React + Vite rebuild of https://vrmclicks-portfolio.vercel.app/ in a navy / red / black / white palette.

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

Fonts: Anton (poster display), Instrument Serif (accents), Manrope (body), JetBrains Mono (labels).
