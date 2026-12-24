import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
    durationMs: 950,
    label: 'aligning navbar pill',
  },
  {
    target: 'hero',
    sectionId: 'home',
    primaryAgent: 'builder',
    durationMs: 1100,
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

interface TargetMeasurement {
  inViewport: boolean;
  direction: 'in' | 'above' | 'below';
  box: { x: number; y: number; width: number; height: number } | null;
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
 * Measures a real DOM target (`data-agent-target`) relative to the current viewport.
 * Returns direction ('above' | 'below') when off-screen so agents can visibly move
 * toward real off-screen sections instead of silently vanishing or drawing fake boxes.
 */
function measureTarget(targetId: AgentTargetId): TargetMeasurement | null {
  const el = document.querySelector<HTMLElement>(`[data-agent-target="${targetId}"]`);
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  const { w: vw, h: vh } = getViewportSize();
  if (rect.width <= 0 || rect.height <= 0) return null;

  if (rect.bottom <= 10) {
    return { inViewport: false, direction: 'above', box: null };
  }
  if (rect.top >= vh - 10) {
    return { inViewport: false, direction: 'below', box: null };
  }

  const isNav = targetId === 'navbar';
  const pad = isNav ? 6 : 10;
  const minTop = isNav ? 4 : 68;
  const maxBottom = vh - 76;

  const x = clamp(rect.left - pad, 12, vw - 80);
  const y = clamp(rect.top - pad, minTop, maxBottom - 40);
  const right = clamp(rect.right + pad, x + 70, vw - 12);
  const bottom = clamp(rect.bottom + pad, y + (isNav ? 34 : 44), maxBottom);

  return {
    inViewport: true,
    direction: 'in',
    box: {
      x,
      y,
      width: Math.max(70, right - x),
      height: Math.max(34, bottom - y),
    },
  };
}

/**
 * Deterministic safe perimeter anchors strictly clear of the navbar,
 * "PORTFOLIO" center, portrait face, left intro text, right stats, and bottom bar.
 */
function getSafeAnchors(vw: number, vh: number): Record<AgentId, { x: number; y: number }> {
  if (vw < 640) {
    return {
      architect: { x: 10, y: 76 },
      security: { x: 10, y: 122 },
      devops: { x: 10, y: 168 },
      builder: { x: clamp(vw - 88, 170, vw - 84), y: 76 },
      uiux: { x: clamp(vw - 84, 170, vw - 80), y: 122 },
      reviewer: { x: clamp(vw - 96, 160, vw - 92), y: 168 },
    };
  }

  // Short laptop screens (< 760px height): compact 2-row upper clusters above Hero text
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

  // Tall desktop viewports: clean outer lanes alongside PORTFOLIO
  const topY = clamp(Math.round(vh * 0.11), 84, 98);
  const gap = clamp(Math.round(vh * 0.09), 58, 86);
  const leftX = vw < 1280 ? 18 : 24;

  return {
    architect: { x: leftX, y: topY },
    security: { x: leftX, y: topY + gap },
    devops: { x: leftX, y: topY + gap * 2 },
    builder: { x: vw - (vw < 1280 ? 110 : 118), y: topY },
    uiux: { x: vw - (vw < 1280 ? 102 : 110), y: topY + gap },
    reviewer: { x: vw - (vw < 1280 ? 118 : 126), y: topY + gap * 2 },
  };
}

/**
 * Computes a safe corner-adjacent destination when an agent glides to inspect
 * a section target, avoiding the portrait face and key typography.
 */
function getActiveAgentTargetPoint(
  step: BuildStep,
  measurement: TargetMeasurement | null,
  anchors: Record<AgentId, { x: number; y: number }>,
  vw: number,
  vh: number
): { x: number; y: number } {
  const fallback = anchors[step.primaryAgent];
  if (!measurement) return fallback;

  if (!measurement.inViewport) {
    // Move visibly along the outer margin toward the off-screen section direction
    const isLeftAgent = ['architect', 'security', 'devops'].includes(step.primaryAgent);
    const laneX = isLeftAgent ? 24 : vw - 178;
    const edgeY = measurement.direction === 'above' ? 76 : vh - 124;
    return {
      x: clamp(laneX, 12, vw - 140),
      y: clamp(edgeY, 72, vh - 112),
    };
  }

  const box = measurement.box!;
  if (step.target === 'navbar') {
    // Glide cleanly to the left of the floating navbar pill without touching it
    return {
      x: clamp(box.x - 156, 12, vw - 164),
      y: clamp(box.y + 6, 16, 62),
    };
  }

  // Park cleanly on the outer top corner of the real section outline (never over center)
  const isLeftAgent = ['architect', 'security', 'devops'].includes(step.primaryAgent);
  const cornerX = isLeftAgent ? box.x + 12 : box.x + box.width - 154;
  return {
    x: clamp(cornerX, 14, vw - 160),
    y: clamp(box.y + 10, 74, vh - 116),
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
  const [phase, setPhase] = useState<AgentPhase>(() => {
    if (!enabled) return 'off';
    return reducedMotion ? 'static' : 'building';
  });
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [measurement, setMeasurement] = useState<TargetMeasurement | null>(null);
  const [idleTick, setIdleTick] = useState<number>(0);
  const [viewport, setViewport] = useState(getViewportSize);

  const runIdRef = useRef<number>(0);
  const measureRafRef = useRef<number | null>(null);

  const currentStep = useMemo(() => {
    if (stepIndex < 0 || stepIndex >= TARGET_SEQUENCE.length) return null;
    return TARGET_SEQUENCE[stepIndex];
  }, [stepIndex]);

  const syncViewportAndMeasure = useCallback((step: BuildStep | null) => {
    setViewport(getViewportSize());
    if (!step) {
      setMeasurement(null);
      return;
    }
    setMeasurement(measureTarget(step.target));
  }, []);

  // Deterministic, Strict-Mode-safe sequence state machine guarded by runIdRef
  useEffect(() => {
    const runId = ++runIdRef.current;
    const timers: number[] = [];
    let raf1: number | null = null;
    let raf2: number | null = null;

    const cleanup = () => {
      if (runIdRef.current === runId) {
        runIdRef.current += 1;
      }
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };

    if (!enabled) {
      setPhase('off');
      setStepIndex(-1);
      setMeasurement(null);
      onRevealAll();
      onPhaseChange('off', 0);
      return cleanup;
    }

    if (reducedMotion) {
      // Static accessible state: all 6 colored agents clearly visible with zero continuous motion
      setPhase('static');
      setStepIndex(0);
      onRevealAll();
      onPhaseChange('static', AGENTS.length);
      raf1 = window.requestAnimationFrame(() => {
        if (runIdRef.current !== runId) return;
        syncViewportAndMeasure(TARGET_SEQUENCE[0]);
      });
      return cleanup;
    }

    setPhase('building');
    setStepIndex(0);
    setIdleTick(0);
    onPhaseChange('building', AGENTS.length);

    // Wait two frames so layout and section refs exist regardless of fonts/images
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (runIdRef.current !== runId) return;

        syncViewportAndMeasure(TARGET_SEQUENCE[0]);

        let elapsed = 0;
        TARGET_SEQUENCE.forEach((step, idx) => {
          timers.push(
            window.setTimeout(() => {
              if (runIdRef.current !== runId) return;
              setStepIndex(idx);
              syncViewportAndMeasure(step);
            }, elapsed)
          );
          timers.push(
            window.setTimeout(() => {
              if (runIdRef.current !== runId) return;
              onRevealSection(step.sectionId);
            }, elapsed + 160)
          );
          elapsed += step.durationMs;
        });

        // Clear selection outline and leave 3 agents gently hovering
        timers.push(
          window.setTimeout(() => {
            if (runIdRef.current !== runId) return;
            setStepIndex(-1);
            setMeasurement(null);
            setPhase('idle');
            onRevealAll();
            onPhaseChange('idle', IDLE_AGENT_IDS.length);
          }, elapsed + 140)
        );
      });
    });

    return cleanup;
  }, [
    enabled,
    replayKey,
    reducedMotion,
    onPhaseChange,
    onRevealSection,
    onRevealAll,
    syncViewportAndMeasure,
  ]);

  // Re-measure active target smoothly on scroll, resize, image load, font ready, and layout shifts
  useEffect(() => {
    if (!enabled) return;

    const scheduleSync = () => {
      if (measureRafRef.current !== null) return;
      measureRafRef.current = window.requestAnimationFrame(() => {
        measureRafRef.current = null;
        syncViewportAndMeasure(
          phase === 'building' || phase === 'static' ? currentStep : null
        );
      });
    };

    scheduleSync();
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('load', scheduleSync);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleSync);
      ro.observe(document.body);
    }

    let fontCancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fontCancelled) scheduleSync();
      });
    }

    return () => {
      fontCancelled = true;
      if (measureRafRef.current !== null) {
        window.cancelAnimationFrame(measureRafRef.current);
        measureRafRef.current = null;
      }
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('load', scheduleSync);
      ro?.disconnect();
    };
  }, [enabled, phase, currentStep, syncViewportAndMeasure]);

  // Calm deterministic vertical hover tick for idle agents
  useEffect(() => {
    if (!enabled || phase !== 'idle' || reducedMotion) return;
    const interval = window.setInterval(() => {
      setIdleTick((t) => (t + 1) % 2);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [enabled, phase, reducedMotion]);

  // Compute deterministic agent cursor positions (GPU transform + opacity only)
  const poses = useMemo<Record<AgentId, CursorPose>>(() => {
    const anchors = getSafeAnchors(viewport.w, viewport.h);
    const result = {} as Record<AgentId, CursorPose>;

    AGENTS.forEach((agent) => {
      const pt = anchors[agent.id];
      result[agent.id] = {
        x: clamp(pt.x, 8, viewport.w - 92),
        y: clamp(pt.y, 16, viewport.h - 108),
        visible: enabled && (phase === 'building' || phase === 'static'),
        tag: agent.name,
      };
    });

    if (!enabled) return result;

    if (phase === 'building' && currentStep) {
      const activeCfg = getAgent(currentStep.primaryAgent);
      const targetPt = getActiveAgentTargetPoint(
        currentStep,
        measurement,
        anchors,
        viewport.w,
        viewport.h
      );
      const arrowTag =
        measurement && !measurement.inViewport
          ? `${measurement.direction === 'above' ? '↑' : '↓'} ${activeCfg.name} · #${currentStep.target}`
          : `${activeCfg.name} · #${currentStep.target}`;

      result[currentStep.primaryAgent] = {
        x: targetPt.x,
        y: targetPt.y,
        visible: true,
        tag: arrowTag,
      };
      return result;
    }

    if (phase === 'idle') {
      IDLE_AGENT_IDS.forEach((id, idx) => {
        const cfg = getAgent(id);
        const pt = anchors[id];
        const driftY = (idleTick + idx) % 2 === 0 ? -7 : 7;
        result[id] = {
          x: clamp(pt.x, 8, viewport.w - 92),
          y: clamp(pt.y + driftY, 68, viewport.h - 108),
          visible: true,
          tag: cfg.name,
        };
      });
    }

    return result;
  }, [enabled, phase, currentStep, measurement, idleTick, viewport]);

  if (!enabled) return null;

  const activeAgent = currentStep ? getAgent(currentStep.primaryAgent) : null;
  const activeBox = measurement?.inViewport ? measurement.box : null;
  const labelBelow = activeBox ? activeBox.y < 36 : false;

  return (
    <div
      data-testid="agent-overlay"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Thin dashed wireframe outline aligned to real in-viewport target bounds */}
      {(phase === 'building' || phase === 'static') &&
        currentStep &&
        activeBox &&
        activeAgent && (
          <motion.div
            key={`wireframe-${replayKey}-${currentStep.target}`}
            data-testid="agent-selection-box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
            className="absolute left-0 top-0 border border-dashed will-change-transform"
            style={{
              transform: `translate3d(${activeBox.x}px, ${activeBox.y}px, 0)`,
              width: activeBox.width,
              height: activeBox.height,
              borderColor: `${activeAgent.color}CC`,
              backgroundColor: `${activeAgent.color}06`,
            }}
          >
            {/* 4 Corner Resize Handles */}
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

            {/* Compact high-contrast target label */}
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

      {/* Subtle viewport-edge progress pulse when building off-screen sections */}
      {phase === 'building' &&
        currentStep &&
        measurement &&
        !measurement.inViewport &&
        activeAgent && (
          <motion.div
            key={`edge-pulse-${replayKey}-${currentStep.target}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className={`absolute inset-x-4 h-[2px] ${
              measurement.direction === 'above' ? 'top-[62px]' : 'bottom-[68px]'
            }`}
            style={{
              background: `linear-gradient(to right, transparent 0%, ${activeAgent.color} 50%, transparent 100%)`,
            }}
          />
        )}

      {/* 6 colored cursor indicators + legible pill labels */}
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
              opacity: pose.visible ? (phase === 'idle' ? 0.9 : 1) : 0,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    x: { type: 'spring', stiffness: 185, damping: 24, mass: 0.75 },
                    y:
                      phase === 'idle'
                        ? { duration: 2.2, ease: [0.42, 0, 0.58, 1] }
                        : { type: 'spring', stiffness: 185, damping: 24, mass: 0.75 },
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
