import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AgentControlBar } from './components/AgentControlBar';
import { AgentOverlay, AgentPhase } from './components/AgentOverlay';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { TechMarquee } from './components/TechMarquee';
import { WorkGrid } from './components/WorkGrid';
import { AGENTS, SectionId } from './data/portfolio';
import { useMediaPreferences } from './hooks/useMediaPreferences';

const ALL_SECTIONS: SectionId[] = ['home', 'work', 'experience', 'about', 'contact'];

export function App() {
  const { prefersReducedMotion, isSmallTouch } = useMediaPreferences();
  const [agentsEnabled, setAgentsEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [phase, setPhase] = useState<AgentPhase>('building');
  const [liveCount, setLiveCount] = useState<number>(AGENTS.length);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [revealedSections, setRevealedSections] = useState<Set<SectionId>>(
    () => new Set<SectionId>(['home'])
  );

  const handlePhaseChange = useCallback((nextPhase: AgentPhase, nextCount: number) => {
    setPhase(nextPhase);
    setLiveCount(nextCount);
  }, []);

  const handleRevealSection = useCallback((sectionId: SectionId) => {
    setRevealedSections((prev) => {
      if (prev.has(sectionId)) return prev;
      const next = new Set(prev);
      next.add(sectionId);
      return next;
    });
  }, []);

  const handleRevealAll = useCallback(() => {
    setRevealedSections(new Set<SectionId>(ALL_SECTIONS));
  }, []);

  const handleToggleAgents = useCallback(() => {
    setAgentsEnabled((prev) => {
      const next = !prev;
      if (!next) {
        setRevealedSections(new Set<SectionId>(ALL_SECTIONS));
        setPhase('off');
        setLiveCount(0);
      } else {
        setReplayKey((k) => k + 1);
      }
      return next;
    });
  }, []);

  const handleReplay = useCallback(() => {
    setAgentsEnabled(true);
    if (!prefersReducedMotion) {
      setRevealedSections(new Set<SectionId>(['home']));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setReplayKey((k) => k + 1);
  }, [prefersReducedMotion]);

  // Keep sections revealed and update active nav link as the user scrolls
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-agent-section]')
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-agent-section') as SectionId | null;
          if (!id) return;
          if (entry.isIntersecting) {
            setActiveSection(id);
            handleRevealSection(id);
          }
        });
      },
      {
        rootMargin: '-18% 0px -35% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [handleRevealSection]);

  // Reduced motion always renders every section cleanly visible
  const isRevealed = (id: SectionId) =>
    prefersReducedMotion || !agentsEnabled || revealedSections.has(id);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#F04416] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-[#050505]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero revealed={isRevealed('home')} reducedMotion={prefersReducedMotion} />
          <WorkGrid revealed={isRevealed('work')} reducedMotion={prefersReducedMotion} />
          <TechMarquee reducedMotion={prefersReducedMotion} />
          <Experience
            revealed={isRevealed('experience')}
            reducedMotion={prefersReducedMotion}
          />
          <About revealed={isRevealed('about')} reducedMotion={prefersReducedMotion} />
          <Contact revealed={isRevealed('contact')} reducedMotion={prefersReducedMotion} />
        </main>

        {/* Non-blocking Live Agentic Build overlay */}
        <AgentOverlay
          enabled={agentsEnabled}
          replayKey={replayKey}
          reducedMotion={prefersReducedMotion}
          isSmallTouch={isSmallTouch}
          onPhaseChange={handlePhaseChange}
          onRevealSection={handleRevealSection}
          onRevealAll={handleRevealAll}
        />

        {/* Fixed bottom-center glassmorphic control pill */}
        <AgentControlBar
          enabled={agentsEnabled}
          phase={phase}
          liveCount={liveCount}
          onToggle={handleToggleAgents}
          onReplay={handleReplay}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
