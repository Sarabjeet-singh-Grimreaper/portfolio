import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AGENTS, AgentConfig, AgentId, SectionId } from '../data/portfolio';

export type AgentPhase = 'off' | 'building' | 'idle';

export type AgentTargetId =
  | 'hero'
  | 'hero-title'
  | 'work'
  | 'marquee'
  | 'experience'
  | 'about'
  | 'contact';

interface BuildStep {
  target: AgentTargetId;
  sectionId: SectionId;
  primaryAgent: AgentId;
  supportingAgents: AgentId[];
  durationMs: number;
  label: string;
}

const TARGET_SEQUENCE: BuildStep[] = [
  {
    target: 'hero',
    sectionId: 'home',
    primaryAgent: 'architect',
    supportingAgents: ['builder', 'uiux', 'devops'],
    durationMs: 950,
    label: 'framing hero layout',
  },
  {
    target: 'hero-title',
    sectionId: 'home',
    primaryAgent: 'uiux',
    supportingAgents: ['builder', 'architect', 'reviewer'],
    durationMs: 900,
    label: 'setting display type',
  },
  {
    target: 'work',
    sectionId: 'work',
    primaryAgent: 'builder',
    supportingAgents: ['reviewer', 'uiux', 'security'],
    durationMs: 950,
    label: 'mounting project grid',
  },
  {
    target: 'marquee',
    sectionId: 'work',
    primaryAgent: 'devops',
    supportingAgents: ['builder', 'architect'],
    durationMs: 750,
    label: 'streaming stack strip',
  },
  {
    target: 'experience',
    sectionId: 'experience',
    primaryAgent: 'reviewer',
    supportingAgents: ['security', 'architect', 'uiux'],
    durationMs: 850,
    label: 'checking timeline rows',
  },
  {
    target: 'about',
    sectionId: 'about',
    primaryAgent: 'security',
    supportingAgents: ['reviewer', 'uiux', 'builder'],
    durationMs: 850,
    label: 'verifying stack matrix',
  },
  {
    target: 'contact',
    sectionId: 'contact',
    primaryAgent: 'devops',
    supportingAgents: ['builder', 'reviewer', 'architect'],
    durationMs: 850,
    label: 'wiring final links',
  },
];

const IDLE_AGENT_IDS: AgentId[] = ['architect', 'builder', 'uiux'];

interface AgentOverlayProps {
  enabled: boolean;
  replayKey: number;
  isSmallTouch: boolean;
  onPhaseChange: (phase: AgentPhase, liveCount: number) => void;
  onRevealSection: (sectionId: SectionId) => void;
  onRevealAll: () => void;
}

interface RectBox {
  x: number;
  y: number;
  width: number;
  height: number;
  inViewport: boolean;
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

function measureTarget(targetId: AgentTargetId): RectBox | null {
  const el = document.querySelector<HTMLElement>(`[data-agent-target="${targetId}"]`);
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const inViewport = rect.bottom > 24 && rect.top < vh - 24 && rect.width > 0 && rect.height > 0;

  if (!inViewport) {
    return { x: rect.left, y: rect.top, width: rect.width, height: rect.height, inViewport: false };
  }

  const pad = targetId === 'hero-title' ? 10 : 6;
  const left = clamp(rect.left - pad, 10, vw - 40);
  const top = clamp(rect.top - pad, 64, vh - 96);
  const right = clamp(rect.right + pad, left + 60, vw - 10);
  const bottom = clamp(rect.bottom + pad, top + 40, vh - 78);

  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top,
    inViewport: true,
  };
}

function getVisibleTargetRects(): { id: AgentTargetId; box: RectBox }[] {
  const results: { id: AgentTargetId; box: RectBox }[] = [];
  TARGET_SEQUENCE.forEach((step) => {
    const box = measureTarget(step.target);
    if (box && box.inViewport) {
      results.push({ id: step.target, box });
    }
  });
  return results;
}

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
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
  isSmallTouch,
  onPhaseChange,
  onRevealSection,
  onRevealAll,
}: AgentOverlayProps) {
  const [stepIndex, setStepIndex] = useState<number>(-1);
  const [phase, setPhase] = useState<AgentPhase>('building');
  const [activeBox, setActiveBox] = useState<RectBox | null>(null);
  const [idleTick, setIdleTick] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));

  const rafRef = useRef<number | null>(null);
  const idleRectsRef = useRef<{ id: AgentTargetId; box: RectBox }[]>([]);

  const currentStep = useMemo(() => {
    if (stepIndex < 0 || stepIndex >= TARGET_SEQUENCE.length) return null;
    return TARGET_SEQUENCE[stepIndex];
  }, [stepIndex]);

  // Keep viewport size synced
  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Build -> Idle choreography lifecycle
  useEffect(() => {
    if (!enabled) {
      setStepIndex(-1);
      setActiveBox(null);
      setPhase('off');
      onRevealAll();
      onPhaseChange('off', 0);
      return;
    }

    const timers: number[] = [];
    setPhase('building');
    setStepIndex(0);
    onPhaseChange('building', isSmallTouch ? 3 : AGENTS.length);

    let elapsed = 0;
    TARGET_SEQUENCE.forEach((step, idx) => {
      // Agent lands on target and draws wireframe box first
      timers.push(
        window.setTimeout(() => {
          setStepIndex(idx);
        }, elapsed)
      );
      // Reveal section smoothly right after the box outlines it
      timers.push(
        window.setTimeout(() => {
          onRevealSection(step.sectionId);
        }, elapsed + 180)
      );
      elapsed += step.durationMs;
    });

    // Transition smoothly into Idle Phase (3 gentle patrolling agents)
    timers.push(
      window.setTimeout(() => {
        setStepIndex(-1);
        setActiveBox(null);
        setPhase('idle');
        idleRectsRef.current = getVisibleTargetRects();
        onRevealAll();
        onPhaseChange('idle', IDLE_AGENT_IDS.length);
      }, elapsed + 160)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [enabled, replayKey, isSmallTouch, onPhaseChange, onRevealSection, onRevealAll]);

  // Track active target bounding rect on scroll & resize using rAF
  useEffect(() => {
    if (!enabled || phase !== 'building' || !currentStep) {
      setActiveBox(null);
      return;
    }

    const updateRect = () => {
      const measured = measureTarget(currentStep.target);
      if (measured && measured.inViewport) {
        setActiveBox(measured);
        return;
      }

      // If target is below the current viewport during the fast intro sweep,
      // show a clean wireframe preview frame in the visible viewport lane so
      // the user always sees the choreographed agents assembling sections.
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const slot = stepIndex % 4;
      const frameW = clamp(vw * 0.44, 220, 480);
      const frameH = clamp(vh * 0.24, 110, 190);
      const xSlots = [vw * 0.08, vw - frameW - vw * 0.08, vw * 0.14, vw - frameW - vw * 0.12];
      const ySlots = [vh * 0.22, vh * 0.34, vh * 0.48, vh * 0.28];

      setActiveBox({
        x: clamp(xSlots[slot], 16, vw - frameW - 16),
        y: clamp(ySlots[slot], 78, vh - frameH - 96),
        width: frameW,
        height: frameH,
        inViewport: true,
      });
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateRect();
      });
    };

    updateRect();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [enabled, phase, currentStep, stepIndex]);

  // Refresh visible targets & advance idle patrol waypoints smoothly
  useEffect(() => {
    if (!enabled || phase !== 'idle') return;

    const refresh = () => {
      idleRectsRef.current = getVisibleTargetRects();
      setIdleTick((t) => t + 1);
    };

    const interval = window.setInterval(refresh, 2900);
    window.addEventListener('scroll', refresh, { passive: true });
    window.addEventListener('resize', refresh, { passive: true });

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('scroll', refresh);
      window.removeEventListener('resize', refresh);
    };
  }, [enabled, phase]);

  // Compute cursor poses (strictly x/y/opacity/scale GPU transforms)
  const poses = useMemo<Record<AgentId, CursorPose>>(() => {
    const base: Record<AgentId, CursorPose> = {
      architect: { x: 40, y: 120, visible: false, tag: 'Architect' },
      builder: { x: viewport.w - 150, y: 160, visible: false, tag: 'Builder' },
      uiux: { x: viewport.w * 0.55, y: 140, visible: false, tag: 'UI/UX' },
      reviewer: { x: viewport.w - 140, y: viewport.h - 160, visible: false, tag: 'Reviewer' },
      security: { x: 48, y: viewport.h - 180, visible: false, tag: 'Security' },
      devops: { x: viewport.w * 0.72, y: viewport.h - 150, visible: false, tag: 'DevOps' },
    };

    if (!enabled) return base;

    if (phase === 'building' && currentStep && activeBox) {
      const ordered: AgentId[] = [
        currentStep.primaryAgent,
        ...currentStep.supportingAgents,
        ...AGENTS.map((a) => a.id).filter(
          (id) =>
            id !== currentStep.primaryAgent && !currentStep.supportingAgents.includes(id)
        ),
      ];

      // Position active agent near the box's top-left corner, supporting agents around edges
      const anchors = [
        { rx: 0.04, ry: 0.04 },
        { rx: 0.88, ry: 0.14 },
        { rx: 0.78, ry: 0.86 },
        { rx: 0.12, ry: 0.82 },
        { rx: 0.52, ry: 0.06 },
        { rx: 0.92, ry: 0.56 },
      ];

      const maxVisible = isSmallTouch ? 3 : AGENTS.length;

      ordered.forEach((id, idx) => {
        const anchor = anchors[idx % anchors.length];
        const cfg = getAgent(id);
        const rawX = activeBox.x + activeBox.width * anchor.rx;
        const rawY = activeBox.y + activeBox.height * anchor.ry;
        base[id] = {
          x: clamp(rawX, 16, viewport.w - 130),
          y: clamp(rawY, 72, viewport.h - 104),
          visible: idx < maxVisible,
          tag: idx === 0 ? `${cfg.name} · ${currentStep.target}` : cfg.name,
        };
      });

      return base;
    }

    if (phase === 'idle') {
      const visibles = idleRectsRef.current;
      IDLE_AGENT_IDS.forEach((id, idx) => {
        const cfg = getAgent(id);
        if (visibles.length > 0) {
          const chosen = visibles[(idleTick + idx) % visibles.length].box;
          const cornerOffsets = [
            { rx: 0.03, ry: 0.12 },
            { rx: 0.86, ry: 0.22 },
            { rx: 0.76, ry: 0.82 },
          ];
          const off = cornerOffsets[idx % cornerOffsets.length];
          base[id] = {
            x: clamp(chosen.x + chosen.width * off.rx, 20, viewport.w - 122),
            y: clamp(chosen.y + chosen.height * off.ry, 78, viewport.h - 104),
            visible: true,
            tag: cfg.name,
          };
        } else {
          const fallback = [
            { x: 32, y: 120 + (idleTick % 3) * 32 },
            { x: viewport.w - 128, y: 150 + (idleTick % 3) * 28 },
            { x: viewport.w - 136, y: viewport.h - 140 - (idleTick % 2) * 24 },
          ][idx];
          base[id] = {
            x: clamp(fallback.x, 16, viewport.w - 120),
            y: clamp(fallback.y, 76, viewport.h - 100),
            visible: true,
            tag: cfg.name,
          };
        }
      });
    }

    return base;
  }, [enabled, phase, currentStep, activeBox, idleTick, viewport, isSmallTouch]);

  if (!enabled) return null;

  const activeAgent = currentStep ? getAgent(currentStep.primaryAgent) : null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Crisp dashed wireframe selection rectangle with 4 corner resize handles */}
      <AnimatePresence>
        {phase === 'building' && currentStep && activeBox && activeAgent && (
          <motion.div
            key={`wireframe-${replayKey}`}
            initial={{
              opacity: 0,
              x: activeBox.x,
              y: activeBox.y,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: activeBox.x,
              y: activeBox.y,
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{
              x: { type: 'spring', stiffness: 210, damping: 28, mass: 0.8 },
              y: { type: 'spring', stiffness: 210, damping: 28, mass: 0.8 },
              scale: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.22 },
            }}
            className="absolute left-0 top-0 border border-dashed will-change-transform"
            style={{
              width: activeBox.width,
              height: activeBox.height,
              borderColor: `${activeAgent.color}CC`,
              backgroundColor: `${activeAgent.color}08`,
            }}
          >
            {/* 4 Corner Resize Handles */}
            <span
              className="absolute -left-[4px] -top-[4px] h-[8px] w-[8px] bg-[#0A0A0A]"
              style={{ border: `1.5px solid ${activeAgent.color}` }}
            />
            <span
              className="absolute -right-[4px] -top-[4px] h-[8px] w-[8px] bg-[#0A0A0A]"
              style={{ border: `1.5px solid ${activeAgent.color}` }}
            />
            <span
              className="absolute -bottom-[4px] -left-[4px] h-[8px] w-[8px] bg-[#0A0A0A]"
              style={{ border: `1.5px solid ${activeAgent.color}` }}
            />
            <span
              className="absolute -bottom-[4px] -right-[4px] h-[8px] w-[8px] bg-[#0A0A0A]"
              style={{ border: `1.5px solid ${activeAgent.color}` }}
            />

            {/* Target Label Badge */}
            <div
              className="absolute -top-[21px] left-0 inline-flex items-center gap-1.5 rounded-[2px] px-1.5 py-[2px] font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]"
              style={{ backgroundColor: activeAgent.color }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]/80" />
              <span>{activeAgent.name}</span>
              <span className="opacity-70">#{currentStep.target}</span>
              <span className="hidden opacity-65 sm:inline">— {currentStep.label}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Color-coded SVG arrow cursors + monospace pill badges */}
      {AGENTS.map((agent) => {
        const pose = poses[agent.id];
        return (
          <motion.div
            key={agent.id}
            initial={false}
            animate={{
              x: pose.x,
              y: pose.y,
              opacity: pose.visible ? 1 : 0,
              scale: pose.visible ? 1 : 0.85,
            }}
            transition={{
              x:
                phase === 'idle'
                  ? { duration: 2.4, ease: [0.42, 0, 0.58, 1] }
                  : { type: 'spring', stiffness: 190, damping: 24, mass: 0.75 },
              y:
                phase === 'idle'
                  ? { duration: 2.4, ease: [0.42, 0, 0.58, 1] }
                  : { type: 'spring', stiffness: 190, damping: 24, mass: 0.75 },
              opacity: { duration: 0.25 },
              scale: { duration: 0.25 },
            }}
            className="absolute left-0 top-0 flex items-start gap-0.5 will-change-transform"
          >
            <CursorArrow color={agent.color} />
            <span
              className="mt-3 whitespace-nowrap rounded-[3px] px-1.5 py-[2px] font-mono text-[9px] font-semibold tracking-tight text-[#0A0A0A] shadow-[0_6px_16px_rgba(0,0,0,0.75)]"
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
