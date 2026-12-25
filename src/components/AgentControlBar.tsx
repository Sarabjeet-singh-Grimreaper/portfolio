import { Pause, Play, Power, RotateCcw } from 'lucide-react';

interface Props {
  enabled: boolean;
  paused: boolean;
  count: number;
  onToggle: () => void;
  onPause: () => void;
  onReplay: () => void;
}

export function AgentControlBar({ enabled, paused, count, onToggle, onPause, onReplay }: Props) {
  return <aside className="agent-dock" aria-label="Build animation controls">
    <span className="dock-status" role="status"><i className={enabled && !paused ? 'lit' : ''} />
      {enabled ? paused ? 'Paused' : count + ' agents live' : 'Agents offline'}
    </span>
    <button disabled={!enabled} onClick={onPause} aria-label={paused ? 'Resume animation' : 'Pause animation'}>
      {paused ? <Play size={13} /> : <Pause size={13} />}
    </button>
    <button aria-pressed={enabled} onClick={onToggle}><Power size={12} /> Agents {enabled ? 'on' : 'off'}</button>
    <button className="dock-replay" onClick={onReplay}><RotateCcw size={12} /> Replay</button>
  </aside>;
}
