import albumsRaw from './albums.json';
import toolsRaw from './tools.json';
import videosRaw from './videos.json';

/* Albums — the original sets plus newer additions. */
export const ALBUMS = albumsRaw.map((a, i) => ({
  ...a,
  index: i,
  year: '2026',
  city: 'Bengaluru',
  coverSrc: a.photos[a.cover].src,
  // original site nudged the Javed Ali cover up a touch
  coverPosition: a.slug === 'javed-ali' ? '50% 40%' : '50% 50%',
  photos: a.photos.map((p, k) => ({ ...p, album: i, k }))
}));

export const ALL_PHOTOS = ALBUMS.flatMap(a => a.photos);

export const TOTAL_PHOTOS = ALL_PHOTOS.length;

/* Films: add a { "title", "url" } entry to src/videos.json to put a new video on the site. */
export const VIDEOS = videosRaw.filter(v => v && v.url);

export const TOOLS = toolsRaw.tools.filter(t => t.name !== 'Canva').map(t => ({
  ...t,
  svg: t.svg.replace('Inter,Arial,sans-serif', 'Anton,Arial,sans-serif').replace('font-weight="800"', 'font-weight="400"')
}));

export const ICONS = {
  instagram: toolsRaw.instagram,
  gmail: toolsRaw.gmail
};

export const CONTACT = {
  instagram: 'https://instagram.com/vrm.clicks',
  handle: '@vrm.clicks',
  email: 'ig.vrm.clicks@gmail.com'
};
