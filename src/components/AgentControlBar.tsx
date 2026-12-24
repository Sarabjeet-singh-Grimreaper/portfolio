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
      aria-label="Live Multi-Agent Build controls"
      className="pointer-events-auto fixed bottom-4 left-1/2 z-[60] w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-5"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#0B0B0B]/88 px-2.5 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.85)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2">
        {/* Live pulsing dot + agent count */}
        <div
          className="flex items-center gap-1.5 pr-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[#E5E5E5] sm:gap-2 sm:pr-1 sm:text-[11px] sm:tracking-[0.14em]"
          aria-live="polite"
        >
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              enabled
                ? phase === 'building'
                  ? 'animate-live-dot bg-[#FF4D00]'
                  : 'animate-live-dot bg-[#22C55E]'
                : 'bg-[#525252]'
            }`}
          />
          <span className="whitespace-nowrap">
            {displayCount} <span className="hidden sm:inline">AGENTS </span>LIVE
          </span>
        </div>

        <span className="h-3.5 w-px bg-[#262626] sm:h-4" aria-hidden="true" />

        {/* Toggle ON / OFF */}
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={enabled}
          aria-label={enabled ? 'Turn live agent overlay off' : 'Turn live agent overlay on'}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2E2E2E] bg-[#161616] px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#F5F5F5] transition-colors hover:border-[#444444] hover:bg-[#222222] sm:px-3 sm:text-[11px] sm:tracking-[0.12em]"
        >
          <span
            aria-hidden="true"
            className={`hidden h-1.5 w-1.5 rounded-full transition-colors sm:inline-block ${
              enabled ? 'bg-[#22C55E]' : 'bg-[#666666]'
            }`}
          />
          <span>AGENTS {enabled ? 'ON' : 'OFF'}</span>
        </button>

        {/* Orange REPLAY button */}
        <button
          type="button"
          onClick={onReplay}
          aria-label="Replay the live multi-agent build sequence"
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#FF4D00] px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] transition-colors hover:bg-[#FF6420] sm:gap-1.5 sm:px-3 sm:text-[11px] sm:tracking-[0.12em]"
        >
          <RotateCcw className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
          <span>REPLAY</span>
        </button>
      </div>
    </div>
  );
}
