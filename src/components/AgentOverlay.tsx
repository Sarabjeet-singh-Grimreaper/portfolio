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
    durationMs: 1100,
    label: 'framing hero composition',
  },
  {
    target: 'work',
    sectionId: 'work',
    primaryAgent: 'uiux',
    durationMs: 950,
    label: 'mounting project grid',
  },
  {
    target: 'experience',
    sectionId: 'experience',
    primaryAgent: 'reviewer',
    durationMs: 900,
    label: 'verifying timeline rows',
  },
  {
    target: 'about',
    sectionId: 'about',
    primaryAgent: 'security',
    durationMs: 900,
    label: 'inspecting stack matrix',
  },
  {
    target: 'contact',
    sectionId: 'contact',
    primaryAgent: 'devops',
    durationMs: 950,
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
  const inViewport =
    rect.bottom > 8 && rect.top < vh - 8 && rect.width > 0 && rect.height > 0;

  if (!inViewport) {
    return {
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
      inViewport: false,
    };
  }

  // Allow the navbar outline to hug the floating top pill cleanly
  const isNav = targetId === 'navbar';
  const pad = isNav ? 6 : 12;
  const minTop = isNav ? 4 : 68;
  const left = clamp(rect.left - pad, 10, vw - 60);
  const top = clamp(rect.top - pad, minTop, vh - 96);
  const right = clamp(rect.right + pad, left + 80, vw - 10);
  const bottom = clamp(rect.bottom + pad, top + (isNav ? 36 : 48), vh - 78);

  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top,
    inViewport: true,
  };
}

function fallbackPreviewBox(stepIndex: number, vw: number, vh: number): RectBox {
  const w = clamp(vw * 0.42, 220, 480);
  const h = clamp(vh * 0.24, 110, 180);
  const slots = [
    { x: vw * 0.08, y: vh * 0.22 },
    { x: vw - w - vw * 0.08, y: vh * 0.24 },
    { x: vw * 0.12, y: vh * 0.44 },
    { x: vw - w - vw * 0.1, y: vh * 0.4 },
    { x: vw * 0.28, y: vh * 0.3 },
  ];
  const pt = slots[Math.max(0, stepIndex) % slots.length];
  return {
    x: clamp(pt.x, 16, vw - w - 16),
    y: clamp(pt.y, 82, vh - h - 98),
    width: w,
    height: h,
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

/**
 * Clean static perimeter anchors keeping all 6 colored agents clearly visible
 * around page edges without obstructing the headline, portrait, or buttons.
 */
function getEdgeConstellation(vw: number, vh: number): Record<AgentId, { x: number; y: number }> {
  const isMobile = vw < 640;
  if (isMobile) {
    return {
      architect: { x: 14, y: 120 },
      builder: { x: clamp(vw - 92, 160, vw - 86), y: 132 },
      uiux: { x: clamp(vw - 88, 160, vw - 80), y: 270 },
      security: { x: 14, y: 290 },
      reviewer: { x: clamp(vw - 98, 150, vw - 92), y: clamp(vh - 290, 420, vh - 190) },
      devops: { x: clamp(vw - 92, 160, vw - 84), y: clamp(vh - 175, 520, vh - 120) },
    };
  }
  return {
    architect: { x: clamp(vw * 0.04, 14, 72), y: clamp(vh * 0.14, 76, 150) },
    builder: { x: clamp(vw - 122, 160, vw - 118), y: clamp(vh * 0.18, 86, 180) },
    uiux: { x: clamp(vw * 0.64, 190, vw - 220), y: clamp(vh * 0.3, 180, 290) },
    reviewer: { x: clamp(vw - 134, 170, vw - 128), y: clamp(vh * 0.6, 360, vh - 190) },
    security: { x: clamp(vw * 0.29, 340, vw * 0.35), y: clamp(vh * 0.39, 260, vh - 380) },
    devops: { x: clamp(vw * 0.69, 170, vw - 190), y: clamp(vh * 0.72, 420, vh - 140) },
  };
}

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="17"
      height="17"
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
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [phase, setPhase] = useState<AgentPhase>(() =>
    reducedMotion ? 'static' : 'building'
  );
  const [activeBox, setActiveBox] = useState<RectBox | null>(null);
  const [idleTick, setIdleTick] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? document.documentElement.clientWidth || window.innerWidth : 1280,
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
      setViewport({
        w: document.documentElement.clientWidth || window.innerWidth,
        h: window.innerHeight,
      });
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Build -> Idle (or Static under reduced motion) lifecycle
  useEffect(() => {
    if (!enabled) {
      setPhase('off');
      setStepIndex(-1);
      setActiveBox(null);
      onRevealAll();
      onPhaseChange('off', 0);
      return;
    }

    if (reducedMotion) {
      // Respect reduced motion while keeping all 6 agents clearly visible & static
      setPhase('static');
      setStepIndex(0);
      onRevealAll();
      onPhaseChange('static', AGENTS.length);
      return;
    }

    const timers: number[] = [];
    setPhase('building');
    setStepIndex(0);
    onPhaseChange('building', AGENTS.length);

    let elapsed = 0;
    TARGET_SEQUENCE.forEach((step, idx) => {
      timers.push(
        window.setTimeout(() => {
          setStepIndex(idx);
        }, elapsed)
      );
      timers.push(
        window.setTimeout(() => {
          onRevealSection(step.sectionId);
        }, elapsed + 160)
      );
      elapsed += step.durationMs;
    });

    // After the opening sequence completes, leave 3 agents gently hovering
    timers.push(
      window.setTimeout(() => {
        setStepIndex(-1);
        setActiveBox(null);
        setPhase('idle');
        idleRectsRef.current = getVisibleTargetRects();
        onRevealAll();
        onPhaseChange('idle', IDLE_AGENT_IDS.length);
      }, elapsed + 120)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [enabled, replayKey, reducedMotion, onPhaseChange, onRevealSection, onRevealAll]);

  // Track active target bounding rect on scroll & resize using rAF
  useEffect(() => {
    if (!enabled || (phase !== 'building' && phase !== 'static') || !currentStep) {
      setActiveBox(null);
      return;
    }

    const updateRect = () => {
      const measured = measureTarget(currentStep.target);
      if (measured && measured.inViewport) {
        setActiveBox(measured);
      } else {
        setActiveBox(fallbackPreviewBox(stepIndex, window.innerWidth, window.innerHeight));
      }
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

  // Gentle idle patrol loop (skipped under reduced motion)
  useEffect(() => {
    if (!enabled || phase !== 'idle' || reducedMotion) return;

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
  }, [enabled, phase, reducedMotion]);

  // Compute poses — ALL 6 agents start visible immediately on load and during Build/Static
  const poses = useMemo<Record<AgentId, CursorPose>>(() => {
    const constellation = getEdgeConstellation(viewport.w, viewport.h);
    const result = {} as Record<AgentId, CursorPose>;

    AGENTS.forEach((agent) => {
      result[agent.id] = {
        x: constellation[agent.id].x,
        y: constellation[agent.id].y,
        visible: enabled && (phase === 'building' || phase === 'static'),
        tag: agent.name,
      };
    });

    if (!enabled) return result;

    if (phase === 'building' && currentStep && activeBox) {
      // Keep the primary agent pinned cleanly to the active wireframe corner,
      // while the other 5 stay clearly visible in crisp non-overlapping margin spots
      const activeCfg = getAgent(currentStep.primaryAgent);
      const isNav = currentStep.target === 'navbar';
      result[currentStep.primaryAgent] = {
        x: clamp(activeBox.x + 8, 12, viewport.w - 138),
        y: clamp(isNav ? activeBox.y + activeBox.height + 6 : activeBox.y + 8, 62, viewport.h - 102),
        visible: true,
        tag: `${activeCfg.name} · ${currentStep.target}`,
      };
      return result;
    }

    if (phase === 'idle') {
      const visibles = idleRectsRef.current;
      IDLE_AGENT_IDS.forEach((id, idx) => {
        const cfg = getAgent(id);
        if (visibles.length > 0) {
          const chosen = visibles[(idleTick + idx) % visibles.length].box;
          const spots = [
            { rx: 0.04, ry: 0.14 },
            { rx: 0.88, ry: 0.24 },
            { rx: 0.82, ry: 0.78 },
          ];
          const off = spots[idx % spots.length];
          result[id] = {
            x: clamp(chosen.x + chosen.width * off.rx, 16, viewport.w - 122),
            y: clamp(chosen.y + chosen.height * off.ry, 74, viewport.h - 104),
            visible: true,
            tag: cfg.name,
          };
        } else {
          result[id] = {
            x: constellation[id].x,
            y: constellation[id].y + (idleTick % 2 === 0 ? -8 : 8),
            visible: true,
            tag: cfg.name,
          };
        }
      });
    }

    return result;
  }, [enabled, phase, currentStep, activeBox, idleTick, viewport]);

  if (!enabled) return null;

  const activeAgent = currentStep ? getAgent(currentStep.primaryAgent) : null;
  const labelBelow = activeBox ? activeBox.y < 36 : false;

  return (
    <div
      data-testid="agent-overlay"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Thin dashed wireframe selection outline with 4 corner resize handles */}
      {(phase === 'building' || phase === 'static') && currentStep && activeBox && activeAgent && (
        <motion.div
          key={`wireframe-${replayKey}`}
          data-testid="agent-selection-box"
          initial={false}
          animate={{
            opacity: 1,
            x: activeBox.x,
            y: activeBox.y,
          }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  x: { type: 'spring', stiffness: 220, damping: 28, mass: 0.8 },
                  y: { type: 'spring', stiffness: 220, damping: 28, mass: 0.8 },
                }
          }
          className="absolute left-0 top-0 border border-dashed will-change-transform"
          style={{
            width: activeBox.width,
            height: activeBox.height,
            borderColor: `${activeAgent.color}E6`,
            backgroundColor: `${activeAgent.color}0A`,
          }}
        >
          {/* 4 Corner Handles */}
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

          {/* High-contrast monospace target badge */}
          <div
            className={`absolute left-0 inline-flex items-center gap-1.5 rounded-[2px] px-2 py-[2px] font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#0A0A0A] shadow-[0_4px_12px_rgba(0,0,0,0.75)] ${
              labelBelow ? '-bottom-[23px]' : '-top-[22px]'
            }`}
            style={{ backgroundColor: activeAgent.color }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]/80" />
            <span>{activeAgent.name}</span>
            <span className="opacity-75">#{currentStep.target}</span>
            <span className="hidden opacity-75 sm:inline">— {currentStep.label}</span>
          </div>
        </motion.div>
      )}

      {/* All 6 color-coded SVG cursor icons + legible monospace pill labels */}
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
              opacity: pose.visible ? 1 : 0,
              scale: pose.visible ? 1 : 0.9,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    x:
                      phase === 'idle'
                        ? { duration: 2.2, ease: [0.42, 0, 0.58, 1] }
                        : { type: 'spring', stiffness: 185, damping: 24, mass: 0.75 },
                    y:
                      phase === 'idle'
                        ? { duration: 2.2, ease: [0.42, 0, 0.58, 1] }
                        : { type: 'spring', stiffness: 185, damping: 24, mass: 0.75 },
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.2 },
                  }
            }
            className="absolute left-0 top-0 flex items-start gap-0.5 will-change-transform"
          >
            <CursorArrow color={agent.color} />
            <span
              className="mt-3 whitespace-nowrap rounded-[3px] px-2 py-[2px] font-mono text-[10px] font-bold tracking-tight text-[#0A0A0A] shadow-[0_6px_16px_rgba(0,0,0,0.85)]"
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
