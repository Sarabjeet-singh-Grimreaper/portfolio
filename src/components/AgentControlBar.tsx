import { RotateCcw } from 'lucide-react';
import { AgentPhase } from './AgentOverlay';

interface AgentControlBarProps {
  enabled: boolean;
  phase: AgentPhase;
  liveCount: number;
  onToggle: () => void;
  onReplay: () => void;
}

export function AgentControlBar({
  enabled,
  phase,
  liveCount,
  onToggle,
  onReplay,
}: AgentControlBarProps) {
  const displayCount = enabled ? liveCount : 0;

  return (
    <div
      role="region"
      aria-label="Live Agentic Build controls"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3 sm:bottom-5"
    >
      <div className="flex items-center gap-2 rounded-full border border-[#242424] bg-[#0B0B0B]/88 px-3 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2">
        {/* Live status indicator + count */}
        <div
          className="flex items-center gap-2 pr-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#E5E5E5] sm:text-[11px]"
          aria-live="polite"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              enabled
                ? phase === 'building'
                  ? 'animate-live-dot bg-[#F04416]'
                  : 'animate-live-dot bg-[#22C55E]'
                : 'bg-[#525252]'
            }`}
          />
          <span className="whitespace-nowrap">
            {displayCount} AGENTS LIVE
          </span>
        </div>

        <span className="h-4 w-px bg-[#2A2A2A]" aria-hidden="true" />

        {/* Toggle ON / OFF */}
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={enabled}
          aria-label={enabled ? 'Turn live agent overlay off' : 'Turn live agent overlay on'}
          className="whitespace-nowrap rounded-full border border-[#2D2D2D] bg-[#1A1A1A] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F5F5F5] transition-colors hover:border-[#444444] hover:bg-[#222222] sm:px-3 sm:text-[11px]"
        >
          AGENTS {enabled ? 'ON' : 'OFF'}
        </button>

        {/* Orange REPLAY button */}
        <button
          type="button"
          onClick={onReplay}
          aria-label="Replay the live agentic build sequence"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F04416] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#050505] transition-colors hover:bg-[#FF5722] sm:px-3 sm:text-[11px]"
        >
          <RotateCcw className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
          <span>REPLAY</span>
        </button>
      </div>
    </div>
  );
}
