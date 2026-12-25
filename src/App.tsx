import { useEffect, useState } from 'react';
import { AgentControlBar } from './components/AgentControlBar';
import { AgentOverlay, CREW, BootScreen } from './components/AgentOverlay';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { TechMarquee } from './components/TechMarquee';
import { WorkGrid } from './components/WorkGrid';
import { SectionId } from './data/portfolio';
import { useMediaPreferences } from './hooks/useMediaPreferences';

export function App() {
  const { prefersReducedMotion } = useMediaPreferences();
  const [enabled, setEnabled] = useState(!prefersReducedMotion);
  const [paused, setPaused] = useState(false);
  const [boot, setBoot] = useState(!prefersReducedMotion && !location.hash);
  const [run, setRun] = useState(0);
  const [section, setSection] = useState<SectionId>('home');
  const [compact, setCompact] = useState(window.matchMedia('(max-width: 620px)').matches);
  const count = compact ? 6 : CREW.length;

  useEffect(() => {
    const query = window.matchMedia('(max-width: 620px)');
    const sync = () => setCompact(query.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!boot) return;
    const timer = window.setTimeout(() => setBoot(false), 760);
    return () => window.clearTimeout(timer);
  }, [boot, run]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setSection(entry.target.id as SectionId);
      }
    }, { rootMargin: '-15% 0px -48%' });
    document.querySelectorAll('[data-agent-section]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      setBoot(false);
    }
  }, [prefersReducedMotion]);

  function replay() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPaused(false);
    setEnabled(true);
    setRun(value => value + 1);
    setBoot(!prefersReducedMotion);
  }

  const starting = boot && !prefersReducedMotion;
  return <div className={paused ? "portfolio-stage build-paused" : "portfolio-stage"}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navbar activeSection={section} />
    <main id="main-content">
      <Hero />
      <WorkGrid revealed />
      <TechMarquee reducedMotion={prefersReducedMotion || !enabled} />
      <Experience revealed />
      <About revealed />
      <Contact revealed />
    </main>
    {starting && <BootScreen count={count} onSkip={() => setBoot(false)} />}
    {enabled && !starting && <AgentOverlay key={run} count={count} paused={paused} />}
    {!starting && <AgentControlBar enabled={enabled} paused={paused} count={count}
      onPause={() => setPaused(value => !value)}
      onToggle={() => { setEnabled(value => !value); setPaused(false); }} onReplay={replay} />}
  </div>;
}

export default App;

