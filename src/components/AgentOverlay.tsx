import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AGENTS, AgentConfig, AgentId, SectionId } from '../data/portfolio';

export type AgentPhase = 'off' | 'building' | 'idle' | 'static';

export type AgentTargetId =
  | 'navbar'
  | 'hero'
  | 'work'
  | 'experience'
  | 'about'
  | 'contact';

interface BuildStep {
  target: AgentTargetId;
  sectionId: SectionId;
  primaryAgent: AgentId;
  durationMs: number;
  label: string;
}

const TARGET_SEQUENCE: BuildStep[] = [
  {
    target: 'navbar',
    sectionId: 'home',
    primaryAgent: 'architect',
    durationMs: 900,
    label: 'aligning navbar pill',
  },
  {
    target: 'hero',
    sectionId: 'home',
    primaryAgent: 'builder',
    durationMs: 1050,
    label: 'framing hero composition',
  },
  {
    target: 'work',
    sectionId: 'work',
    primaryAgent: 'uiux',
    durationMs: 900,
    label: 'mounting project grid',
  },
  {
    target: 'experience',
    sectionId: 'experience',
    primaryAgent: 'reviewer',
    durationMs: 850,
    label: 'verifying timeline rows',
  },
  {
    target: 'about',
    sectionId: 'about',
    primaryAgent: 'security',
    durationMs: 850,
    label: 'inspecting stack matrix',
  },
  {
    target: 'contact',
    sectionId: 'contact',
    primaryAgent: 'devops',
    durationMs: 900,
    label: 'wiring final links',
  },
];

const IDLE_AGENT_IDS: AgentId[] = ['architect', 'builder', 'uiux'];

interface AgentOverlayProps {
  enabled: boolean;
  replayKey: number;
  reducedMotion: boolean;
  onPhaseChange: (phase: AgentPhase, liveCount: number) => void;
  onRevealSection: (sectionId: SectionId) => void;
  onRevealAll: () => void;
}

interface RectBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CursorPose {
  x: number;
  y: number;
  visible: boolean;
  tag: string;
}

function getAgent(id: AgentId): AgentConfig {
  return AGENTS.find((a) => a.id === id) ?? AGENTS[0];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getViewportSize() {
  if (typeof window === 'undefined') return { w: 1280, h: 720 };
  return {
    w: document.documentElement.clientWidth || window.innerWidth,
    h: window.innerHeight,
  };
}

/**
 * Measures an actual DOM target in viewport coordinates.
 * Returns null when the element is missing or completely outside the viewport
 * so outlines never float over arbitrary fake boxes.
 */
function measureInViewportTarget(targetId: AgentTargetId): RectBox | null {
  const el = document.querySelector<HTMLElement>(`[data-agent-target="${targetId}"]`);
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  const { w: vw, h: vh } = getViewportSize();

  if (rect.width <= 0 || rect.height <= 0) return null;
  if (rect.bottom <= 8 || rect.top >= vh - 8) return null;

  const isNav = targetId === 'navbar';
  const pad = isNav ? 6 : 12;
  const minTop = isNav ? 4 : 68;
  const maxBottom = vh - 76;

  const x = clamp(rect.left - pad, 12, vw - 80);
  const y = clamp(rect.top - pad, minTop, maxBottom - 40);
  const right = clamp(rect.right + pad, x + 70, vw - 12);
  const bottom = clamp(rect.bottom + pad, y + (isNav ? 34 : 44), maxBottom);

  return {
    x,
    y,
    width: Math.max(70, right - x),
    height: Math.max(34, bottom - y),
  };
}

/**
 * Deterministic safe perimeter anchors keeping all 6 agents inside the viewport
 * and strictly clear of the navbar, name, portrait face, right stats, and bottom bar.
 */
function getSafeAnchors(vw: number, vh: number): Record<AgentId, { x: number; y: number }> {
  if (vw < 640) {
    return {
      architect: { x: 10, y: 80 },
      builder: { x: clamp(vw - 88, 180, vw - 82), y: 80 },
      uiux: { x: clamp(vw - 84, 180, vw - 78), y: 146 },
      security: { x: 10, y: 146 },
      reviewer: { x: clamp(vw - 96, 170, vw - 90), y: 212 },
      devops: { x: 10, y: 212 },
    };
  }

  // Short laptop viewports (vh < 760): compact 2-row upper clusters strictly above
  // "Hello, I'm" and "06+" so zero badges ever collide with Hero text.
  if (vh < 760) {
    return {
      architect: { x: 20, y: 78 },
      security: { x: 118, y: 78 },
      devops: { x: 20, y: 122 },
      builder: { x: vw - 102, y: 78 },
      uiux: { x: vw - 190, y: 78 },
      reviewer: { x: vw - 110, y: 122 },
    };
  }

  // Tall desktop viewports: clean vertical outer lanes alongside PORTFOLIO
  const topY = clamp(Math.round(vh * 0.11), 84, 98);
  const gap = clamp(Math.round(vh * 0.09), 58, 86);
  const leftX = vw < 1280 ? 18 : 24;
  const rightBuilderX = vw - (vw < 1280 ? 110 : 118);
  const rightUiuxX = vw - (vw < 1280 ? 102 : 110);
  const rightReviewerX = vw - (vw < 1280 ? 118 : 126);

  return {
    architect: { x: leftX, y: topY },
    security: { x: leftX, y: topY + gap },
    devops: { x: leftX, y: topY + gap * 2 },
    builder: { x: rightBuilderX, y: topY },
    uiux: { x: rightUiuxX, y: topY + gap },
    reviewer: { x: rightReviewerX, y: topY + gap * 2 },
  };
}

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
    >
      <path
        d="M2.2 1.8L15.4 7.4L9.4 9.5L7.1 15.6L2.2 1.8Z"
        fill={color}
        stroke="#0A0A0A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AgentOverlay({
  enabled,
  replayKey,
  reducedMotion,
  onPhaseChange,
  onRevealSection,
  onRevealAll,
}: AgentOverlayProps) {
  const [phase, setPhase] = useState<AgentPhase>(() =>
    reducedMotion ? 'static' : 'building'
  );
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [activeBox, setActiveBox] = useState<RectBox | null>(null);
  const [idleTick, setIdleTick] = useState<number>(0);
  const [viewport, setViewport] = useState(getViewportSize);

  const measureRafRef = useRef<number | null>(null);

  const currentStep = useMemo(() => {
    if (stepIndex < 0 || stepIndex >= TARGET_SEQUENCE.length) return null;
    return TARGET_SEQUENCE[stepIndex];
  }, [stepIndex]);

  // Keep viewport tracked accurately across resizes
  useEffect(() => {
    const syncViewport = () => setViewport(getViewportSize());
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  // Deterministic Build -> Idle (or Static under reduced motion) state machine
  // Waits two animation frames so DOM layout/refs exist independently of fonts or images.
  useEffect(() => {
    if (!enabled) {
      setPhase('off');
      setStepIndex(-1);
      setActiveBox(null);
      onRevealAll();
      onPhaseChange('off', 0);
      return;
    }

    let cancelled = false;
    let startRaf1: number | null = null;
    let startRaf2: number | null = null;
    const timers: number[] = [];

    const clearAll = () => {
      cancelled = true;
      if (startRaf1 !== null) window.cancelAnimationFrame(startRaf1);
      if (startRaf2 !== null) window.cancelAnimationFrame(startRaf2);
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };

    if (reducedMotion) {
      setPhase('static');
      setStepIndex(0);
      onRevealAll();
      onPhaseChange('static', AGENTS.length);
      return clearAll;
    }

    setPhase('building');
    setStepIndex(0);
    setIdleTick(0);
    onPhaseChange('building', AGENTS.length);

    startRaf1 = window.requestAnimationFrame(() => {
      startRaf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;

        let elapsed = 0;
        TARGET_SEQUENCE.forEach((step, idx) => {
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return;
              setStepIndex(idx);
            }, elapsed)
          );
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return;
              onRevealSection(step.sectionId);
            }, elapsed + 160)
          );
          elapsed += step.durationMs;
        });

        // Clear selection outline and settle into 3 subtle idle agents
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setStepIndex(-1);
            setActiveBox(null);
            setPhase('idle');
            onRevealAll();
            onPhaseChange('idle', IDLE_AGENT_IDS.length);
          }, elapsed + 120)
        );
      });
    });

    return clearAll;
  }, [enabled, replayKey, reducedMotion, onPhaseChange, onRevealSection, onRevealAll]);

  // Measure active target live on scroll, resize, and layout changes (ResizeObserver)
  useEffect(() => {
    if (!enabled || (phase !== 'building' && phase !== 'static') || !currentStep) {
      setActiveBox(null);
      return;
    }

    const measure = () => {
      const box = measureInViewportTarget(currentStep.target);
      setActiveBox(box);
    };

    const scheduleMeasure = () => {
      if (measureRafRef.current !== null) return;
      measureRafRef.current = window.requestAnimationFrame(() => {
        measureRafRef.current = null;
        measure();
      });
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleMeasure);
      ro.observe(document.body);
    }

    return () => {
      if (measureRafRef.current !== null) {
        window.cancelAnimationFrame(measureRafRef.current);
        measureRafRef.current = null;
      }
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      ro?.disconnect();
    };
  }, [enabled, phase, currentStep]);

  // Gentle deterministic vertical hover toggle for idle agents (no random coordinates)
  useEffect(() => {
    if (!enabled || phase !== 'idle' || reducedMotion) return;
    const interval = window.setInterval(() => {
      setIdleTick((t) => (t + 1) % 2);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [enabled, phase, reducedMotion]);

  // Compute deterministic cursor positions inside safe viewport margins
  const poses = useMemo<Record<AgentId, CursorPose>>(() => {
    const anchors = getSafeAnchors(viewport.w, viewport.h);
    const result = {} as Record<AgentId, CursorPose>;

    AGENTS.forEach((agent) => {
      const pt = anchors[agent.id];
      result[agent.id] = {
        x: clamp(pt.x, 8, viewport.w - 92),
        y: clamp(pt.y, 68, viewport.h - 110),
        visible: enabled && (phase === 'building' || phase === 'static'),
        tag: agent.name,
      };
    });

    if (!enabled) return result;

    if (phase === 'building' && currentStep) {
      const activeCfg = getAgent(currentStep.primaryAgent);
      const basePt = anchors[currentStep.primaryAgent];
      result[currentStep.primaryAgent] = {
        x: clamp(basePt.x, 8, viewport.w - 134),
        y: clamp(basePt.y, 68, viewport.h - 110),
        visible: true,
        tag: `${activeCfg.name} · ${currentStep.target}`,
      };
      return result;
    }

    if (phase === 'idle') {
      IDLE_AGENT_IDS.forEach((id, idx) => {
        const cfg = getAgent(id);
        const pt = anchors[id];
        const drift = (idleTick + idx) % 2 === 0 ? -6 : 6;
        result[id] = {
          x: clamp(pt.x, 8, viewport.w - 92),
          y: clamp(pt.y + drift, 68, viewport.h - 110),
          visible: true,
          tag: cfg.name,
        };
      });
    }

    return result;
  }, [enabled, phase, currentStep, idleTick, viewport]);

  if (!enabled) return null;

  const activeAgent = currentStep ? getAgent(currentStep.primaryAgent) : null;
  const labelBelow = activeBox ? activeBox.y < 36 : false;

  return (
    <div
      data-testid="agent-overlay"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Crisp dashed wireframe selection outline aligned to real in-viewport section bounds */}
      {(phase === 'building' || phase === 'static') && currentStep && activeBox && activeAgent && (
        <motion.div
          key={`wireframe-${replayKey}-${currentStep.target}`}
          data-testid="agent-selection-box"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.22 }}
          className="absolute left-0 top-0 border border-dashed will-change-transform"
          style={{
            transform: `translate3d(${activeBox.x}px, ${activeBox.y}px, 0)`,
            width: activeBox.width,
            height: activeBox.height,
            borderColor: `${activeAgent.color}CC`,
            backgroundColor: `${activeAgent.color}06`,
          }}
        >
          {/* 4 Corner Handles */}
          <span
            className="absolute -left-[4px] -top-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
            style={{ border: `1.5px solid ${activeAgent.color}` }}
          />
          <span
            className="absolute -right-[4px] -top-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
            style={{ border: `1.5px solid ${activeAgent.color}` }}
          />
          <span
            className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
            style={{ border: `1.5px solid ${activeAgent.color}` }}
          />
          <span
            className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
            style={{ border: `1.5px solid ${activeAgent.color}` }}
          />

          {/* Compact monospace target badge */}
          <div
            className={`absolute left-0 inline-flex items-center gap-1.5 rounded-[2px] px-1.5 py-[2px] font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-[#0A0A0A] shadow-[0_4px_12px_rgba(0,0,0,0.75)] sm:text-[10px] ${
              labelBelow ? '-bottom-[22px]' : '-top-[21px]'
            }`}
            style={{ backgroundColor: activeAgent.color }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]/80" />
            <span>{activeAgent.name}</span>
            <span className="opacity-75">#{currentStep.target}</span>
            <span className="hidden opacity-70 sm:inline">— {currentStep.label}</span>
          </div>
        </motion.div>
      )}

      {/* Deterministic cursor agents strictly inside safe outer margin lanes */}
      {AGENTS.map((agent) => {
        const pose = poses[agent.id];
        return (
          <motion.div
            key={agent.id}
            data-testid={`agent-cursor-${agent.id}`}
            initial={false}
            animate={{
              x: pose.x,
              y: pose.y,
              opacity: pose.visible ? (phase === 'idle' ? 0.88 : 1) : 0,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    x: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    y: {
                      duration: phase === 'idle' ? 2.4 : 0.45,
                      ease: [0.42, 0, 0.58, 1],
                    },
                    opacity: { duration: 0.2 },
                  }
            }
            className="absolute left-0 top-0 flex items-start gap-0.5 will-change-transform"
          >
            <CursorArrow color={agent.color} />
            <span
              className="mt-2.5 whitespace-nowrap rounded-[3px] px-1.5 py-[2px] font-mono text-[9px] font-bold tracking-tight text-[#0A0A0A] shadow-[0_6px_14px_rgba(0,0,0,0.8)] sm:px-2 sm:text-[10px]"
              style={{ backgroundColor: agent.color }}
            >
              {pose.tag}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
