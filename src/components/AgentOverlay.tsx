import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AGENTS,
  AgentConfig,
  AgentId,
  BUILD_SEQUENCE,
  SectionId,
} from '../data/portfolio';

export type AgentPhase = 'off' | 'building' | 'idle' | 'reduced';

interface AgentOverlayProps {
  enabled: boolean;
  replayKey: number;
  reducedMotion: boolean;
  isSmallTouch: boolean;
  onPhaseChange: (phase: AgentPhase, liveCount: number) => void;
  onRevealSection: (sectionId: SectionId) => void;
  onRevealAll: () => void;
}

interface SectionBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface CursorTarget {
  x: number;
  y: number;
  visible: boolean;
  label: string;
}

const IDLE_AGENTS: AgentId[] = ['architect', 'builder', 'uiux'];

function getAgent(id: AgentId): AgentConfig {
  return AGENTS.find((a) => a.id === id) ?? AGENTS[0];
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function CursorSvg({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
    >
      <path
        d="M2.2 1.8L15.4 7.4L9.4 9.5L7.1 15.6L2.2 1.8Z"
        fill={color}
        stroke="#050505"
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
  isSmallTouch,
  onPhaseChange,
  onRevealSection,
  onRevealAll,
}: AgentOverlayProps) {
  const [stepIndex, setStepIndex] = useState<number>(-1);
  const [isIdle, setIsIdle] = useState(false);
  const [idleTick, setIdleTick] = useState(0);
  const [activeBox, setActiveBox] = useState<SectionBox | null>(null);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));

  const rafRef = useRef<number | null>(null);

  const currentStep = useMemo(() => {
    if (stepIndex < 0 || stepIndex >= BUILD_SEQUENCE.length) return null;
    return BUILD_SEQUENCE[stepIndex];
  }, [stepIndex]);

  // Keep viewport metrics synced
  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Main build sequence lifecycle
  useEffect(() => {
    if (!enabled) {
      setStepIndex(-1);
      setIsIdle(false);
      setActiveBox(null);
      onRevealAll();
      onPhaseChange('off', 0);
      return;
    }

    if (reducedMotion) {
      setStepIndex(-1);
      setIsIdle(false);
      setActiveBox(null);
      onRevealAll();
      onPhaseChange('reduced', 3);
      return;
    }

    const timers: number[] = [];
    setIsIdle(false);
    setStepIndex(0);
    onPhaseChange('building', isSmallTouch ? 2 : AGENTS.length);

    let elapsed = 0;
    BUILD_SEQUENCE.forEach((step, idx) => {
      timers.push(
        window.setTimeout(() => {
          setStepIndex(idx);
          onRevealSection(step.sectionId);
        }, elapsed)
      );
      elapsed += step.durationMs;
    });

    // After final section, settle into calm idle patrol with 3 agents
    timers.push(
      window.setTimeout(() => {
        setStepIndex(-1);
        setActiveBox(null);
        setIsIdle(true);
        onRevealAll();
        onPhaseChange('idle', isSmallTouch ? 2 : IDLE_AGENTS.length);
      }, elapsed + 160)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [enabled, replayKey, reducedMotion, isSmallTouch, onPhaseChange, onRevealSection, onRevealAll]);

  // Track active section bounding rect live during scroll/resize
  useEffect(() => {
    if (!enabled || reducedMotion || !currentStep) {
      setActiveBox(null);
      return;
    }

    const measure = () => {
      const el = document.querySelector<HTMLElement>(
        `[data-agent-section="${currentStep.sectionId}"]`
      );
      if (!el) {
        setActiveBox(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      const pad = 8;
      // Only show selection box if at least partially in viewport
      if (rect.bottom < 20 || rect.top > window.innerHeight - 20) {
        setActiveBox(null);
        return;
      }
      const top = Math.max(rect.top + pad, 68);
      const bottom = Math.min(rect.bottom - pad, window.innerHeight - 76);
      const height = Math.max(44, bottom - top);
      const left = Math.max(rect.left + pad, 12);
      const right = Math.min(rect.right - pad, window.innerWidth - 12);
      const width = Math.max(80, right - left);

      setActiveBox({ top, left, width, height });
    };

    const scheduleMeasure = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        measure();
      });
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [enabled, reducedMotion, currentStep]);

  // Gentle idle patrol ticks
  useEffect(() => {
    if (!enabled || !isIdle || reducedMotion || isSmallTouch) return;
    const interval = window.setInterval(() => {
      setIdleTick((t) => t + 1);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [enabled, isIdle, reducedMotion, isSmallTouch]);

  // Compute cursor target positions
  const cursorTargets = useMemo<Record<AgentId, CursorTarget>>(() => {
    const base: Record<AgentId, CursorTarget> = {
      architect: { x: 140, y: 120, visible: false, label: 'Architect' },
      builder: { x: viewport.w - 200, y: 180, visible: false, label: 'Builder' },
      uiux: { x: viewport.w * 0.52, y: 140, visible: false, label: 'UI/UX' },
      reviewer: { x: viewport.w - 180, y: viewport.h - 190, visible: false, label: 'Reviewer' },
      security: { x: 120, y: viewport.h - 210, visible: false, label: 'Security' },
      devops: { x: viewport.w * 0.7, y: viewport.h - 170, visible: false, label: 'DevOps' },
    };

    if (!enabled || reducedMotion || isSmallTouch) {
      return base;
    }

    if (currentStep) {
      const box = activeBox ?? {
        left: clamp(viewport.w * 0.1, 24, 160),
        top: 120,
        width: clamp(viewport.w * 0.78, 280, viewport.w - 48),
        height: Math.min(360, viewport.h - 220),
      };

      const offsets: { rx: number; ry: number }[] = [
        { rx: 0.16, ry: 0.2 },
        { rx: 0.78, ry: 0.28 },
        { rx: 0.48, ry: 0.68 },
        { rx: 0.82, ry: 0.76 },
        { rx: 0.14, ry: 0.78 },
        { rx: 0.64, ry: 0.18 },
      ];

      const ordered: AgentId[] = [
        currentStep.primaryAgent,
        ...currentStep.supportingAgents,
        ...AGENTS.map((a) => a.id).filter(
          (id) =>
            id !== currentStep.primaryAgent &&
            !currentStep.supportingAgents.includes(id)
        ),
      ];

      ordered.forEach((id, idx) => {
        const off = offsets[idx % offsets.length];
        const isPrimary = idx === 0;
        const isSupporting = idx < 3;
        const x = clamp(box.left + box.width * off.rx, 24, viewport.w - 128);
        const y = clamp(box.top + box.height * off.ry, 78, viewport.h - 110);
        const cfg = getAgent(id);
        base[id] = {
          x,
          y,
          visible: isPrimary || isSupporting,
          label: isPrimary ? `${cfg.name} · active` : cfg.name,
        };
      });

      return base;
    }

    if (isIdle) {
      const waypoints: Record<AgentId, { x: number; y: number }[]> = {
        architect: [
          { x: 32, y: 120 },
          { x: 48, y: 200 },
          { x: 28, y: 290 },
        ],
        builder: [
          { x: viewport.w - 130, y: 145 },
          { x: viewport.w - 148, y: 245 },
          { x: viewport.w - 122, y: 195 },
        ],
        uiux: [
          { x: viewport.w - 140, y: viewport.h - 132 },
          { x: viewport.w - 178, y: viewport.h - 160 },
          { x: 44, y: viewport.h - 142 },
        ],
        reviewer: [{ x: viewport.w - 130, y: viewport.h - 120 }],
        security: [{ x: 44, y: viewport.h - 120 }],
        devops: [{ x: viewport.w * 0.65, y: 110 }],
      };

      IDLE_AGENTS.forEach((id) => {
        const list = waypoints[id];
        const pt = list[idleTick % list.length];
        const cfg = getAgent(id);
        base[id] = {
          x: clamp(pt.x, 24, viewport.w - 126),
          y: clamp(pt.y, 82, viewport.h - 102),
          visible: true,
          label: cfg.name,
        };
      });
    }

    return base;
  }, [enabled, reducedMotion, isSmallTouch, currentStep, activeBox, isIdle, idleTick, viewport]);

  if (!enabled) return null;

  const activeAgentCfg = currentStep ? getAgent(currentStep.primaryAgent) : null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {/* Active Section Selection Rectangle + Corner Handles */}
      <AnimatePresence>
        {!reducedMotion && currentStep && activeBox && activeAgentCfg && (
          <motion.div
            key={`box-${currentStep.sectionId}-${replayKey}`}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              top: activeBox.top,
              left: activeBox.left,
              width: activeBox.width,
              height: activeBox.height,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
            style={{
              border: `1px solid ${activeAgentCfg.color}99`,
            }}
          >
            {/* Corner Handles */}
            <span
              className="absolute -left-[4px] -top-[4px] h-[7px] w-[7px] bg-[#050505]"
              style={{ border: `1.5px solid ${activeAgentCfg.color}` }}
            />
            <span
              className="absolute -right-[4px] -top-[4px] h-[7px] w-[7px] bg-[#050505]"
              style={{ border: `1.5px solid ${activeAgentCfg.color}` }}
            />
            <span
              className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] bg-[#050505]"
              style={{ border: `1.5px solid ${activeAgentCfg.color}` }}
            />
            <span
              className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] bg-[#050505]"
              style={{ border: `1.5px solid ${activeAgentCfg.color}` }}
            />

            {/* Section Inspection Label */}
            <div
              className="absolute left-2.5 top-2 inline-flex items-center gap-1.5 rounded-[2px] px-1.5 py-[2px] font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#050505]"
              style={{ backgroundColor: activeAgentCfg.color }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#050505]/75" />
              <span>{activeAgentCfg.name}</span>
              <span className="hidden opacity-75 sm:inline">// {currentStep.statusText}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Choreographed Agent Cursors (hidden on small touchscreens & reduced motion) */}
      {!reducedMotion &&
        !isSmallTouch &&
        AGENTS.map((agent) => {
          const target = cursorTargets[agent.id];
          return (
            <motion.div
              key={agent.id}
              initial={false}
              animate={{
                x: target.x,
                y: target.y,
                opacity: target.visible ? 1 : 0,
                scale: target.visible ? 1 : 0.88,
              }}
              transition={{
                x: {
                  duration: isIdle ? 2.8 : 0.82,
                  ease: [0.22, 1, 0.36, 1],
                },
                y: {
                  duration: isIdle ? 2.8 : 0.82,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.28 },
                scale: { duration: 0.28 },
              }}
              className="absolute left-0 top-0 flex items-start gap-1 will-change-transform"
            >
              <CursorSvg color={agent.color} />
              <span
                className="mt-2.5 whitespace-nowrap rounded-[3px] px-1.5 py-[2px] font-mono text-[9px] font-semibold tracking-tight text-[#050505] shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
                style={{ backgroundColor: agent.color }}
              >
                {target.label}
              </span>
            </motion.div>
          );
        })}

      {/* Simplified subtle banner on small touchscreens while building */}
      <AnimatePresence>
        {!reducedMotion && isSmallTouch && currentStep && activeAgentCfg && (
          <motion.div
            key={`mobile-step-${currentStep.sectionId}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="absolute left-4 right-4 top-[72px] flex items-center gap-2 border border-[#1E1E1E] bg-[#0B0B0B]/92 px-3 py-1.5 backdrop-blur-md"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: activeAgentCfg.color }}
            />
            <span className="truncate font-mono text-[10px] uppercase tracking-wider text-[#E5E5E5]">
              {activeAgentCfg.name}: {currentStep.statusText}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
