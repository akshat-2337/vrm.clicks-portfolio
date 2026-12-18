import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClickSpark from './components/rb/ClickSpark';
import Intro from './components/Intro';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Tapes from './components/Tapes';
import About from './components/About';
import Works from './components/Works';
import Archive from './components/Archive';
import Films from './components/Films';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Tools from './components/Tools';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import { usePrefersReducedMotion } from './components/ui';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(reduced);
  const [introGone, setIntroGone] = useState(reduced);
  const [viewer, setViewer] = useState(null);

  // Page height shifts as photos load and the masonry lays out; keep GSAP scroll triggers in sync.
  useEffect(() => {
    let t;
    const refresh = () => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener('load', refresh);
    };
  }, []);

  const open = useCallback((album, k = 0) => setViewer({ album, k }), []);
  const close = useCallback(() => setViewer(null), []);

  return (
    <ClickSpark sparkColor="#ffd60a" sparkSize={12} sparkRadius={26} sparkCount={9} duration={480} shape="line" className="click-spark-root">
      {!introGone && <Intro onReveal={() => setReady(true)} onDone={() => setIntroGone(true)} />}
      <Nav />
      <main>
        <Hero ready={ready} onOpen={open} />
        <Tapes />
        <About />
        <Works onOpen={open} paused={!!viewer} />
        <Archive onOpen={open} />
        <Films />
        <Stats />
        <Experience />
        <Tools />
        <Contact />
      </main>
      <Footer />
      <Lightbox state={viewer} onClose={close} />
    </ClickSpark>
  );
}
