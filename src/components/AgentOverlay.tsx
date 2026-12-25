import { CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bot, MousePointer2 } from 'lucide-react';
import { createTypedReveal } from './typedReveal';

export const CREW = [
  ['Layout', '#ffcd65'], ['Typeset', '#84d9af'], ['Copy', '#87d9e3'],
  ['Motion', '#fa9fc6'], ['Render', '#b6a3f5'], ['QA', '#9ab6fa'],
  ['Palette', '#efcb79'], ['Index', '#a9db94'], ['Scout', '#76bbec'],
  ['Review', '#ed9f90'], ['Lint', '#e2e2df'], ['Deploy', '#efad77'],
];

export function BootScreen({ count, onSkip }: { count: number; onSkip: () => void }) {
  const [ready, setReady] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const timer = window.setInterval(() => setReady(Math.min(count, Math.ceil((performance.now() - start) / 620 * count))), 80);
    return () => window.clearInterval(timer);
  }, [count]);
  return <div className="boot-screen">
    <div className="boot-center"><div className="boot-orbit" aria-hidden="true">
      <strong>S</strong>
      {CREW.slice(0,count).map(([name,color], i) => <i key={name} style={{
        background: color, opacity: i < ready ? 1 : 0.15,
        transform: 'rotate(' + i * 360/count + 'deg) translateY(-28px)',
      }} />)}
    </div><p>Booting agents {String(ready).padStart(2,'0')}/{count}</p></div>
    <div className="boot-foot"><span>© 2026 Sarabjeet Singh</span><button onClick={onSkip}>Skip intro ↗</button></div>
  </div>;
}

const REST = [
  [.09,.24],[.42,.62],[.64,.29],[.74,.76],[.31,.41],[.88,.42],
  [.16,.84],[.79,.54],[.54,.81],[.38,.19],[.65,.66],[.22,.57],
];

const APPROACH = 310;
const WIPE = 520;
const HOLD = 160;
interface Piece {
  el: HTMLElement;
  group: Element;
  cue: number;
  due: number;
  visible: boolean;
  writer?: number;
}

export function AgentOverlay({ count, paused }: { count: number; paused: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  const completed = useRef(new WeakSet<HTMLElement>());
  const stopped = useRef(paused);
  useLayoutEffect(() => { stopped.current = paused; }, [paused]);

  useLayoutEffect(() => {
    if (!layer.current) return;
    const cursors = Array.from(layer.current.querySelectorAll<HTMLElement>('.crew-pointer'));
    const frames = Array.from(layer.current.querySelectorAll<HTMLElement>('.selection-frame'));
    const pieces = new Map<HTMLElement, Piece>();
    const groupStarts = new Map<Element, number>();
    const jobs = new Map<number, {
      piece: Piece;
      start: number;
      typing?: ReturnType<typeof createTypedReveal>;
    }>();
    const positions = REST.slice(0,count).map(([x,y]) => [x * innerWidth, y * innerHeight]);
    const seen = completed.current;
    let clock = 0;
    let previous = performance.now();
    let frame = 0;
    let nextAgent = 0;
    const projectGroups = Array.from(document.querySelectorAll('#work article[data-build-group]'));

    for (const el of document.querySelectorAll<HTMLElement>('main [data-build-at]')) {
      if (seen.has(el)) continue;
      const group = el.closest('[data-build-group], [data-agent-section]')!;
      el.dataset.buildState = 'waiting';
      const writer = el.hasAttribute('data-project-copy')
        ? (2 + projectGroups.indexOf(group)) % count
        : undefined;
      pieces.set(el, { el, group, writer, cue: Number(el.dataset.buildAt), due: Infinity, visible: false });
    }

    const observer = new IntersectionObserver(entries => {
      const arrivals = new Map<Element, Piece[]>();
      for (const entry of entries) {
        const piece = pieces.get(entry.target as HTMLElement);
        if (!piece || seen.has(piece.el)) continue;
        piece.visible = entry.isIntersecting;
        if (!piece.visible) { piece.due = Infinity; continue; }
        const batch = arrivals.get(piece.group) ?? [];
        batch.push(piece);
        arrivals.set(piece.group, batch);
      }
      // Rebase late arrivals together. A jump directly to the middle of a card
      // still preserves the spacing between its bullets without playing missed cues.
      for (const [group, batch] of arrivals) {
        const firstCue = Math.min(...batch.map(piece => piece.cue));
        const start = Math.max(groupStarts.get(group) ?? -Infinity, clock - firstCue);
        groupStarts.set(group, start);
        for (const piece of batch) piece.due = start + piece.cue;
      }
    }, { rootMargin: '0px 0px -6% 0px' });
    pieces.forEach(piece => observer.observe(piece.el));

    function finish(piece: Piece) {
      seen.add(piece.el);
      delete piece.el.dataset.buildState;
      piece.el.style.removeProperty('--build-cut');
      piece.el.style.removeProperty('--typed-mask');
      observer.unobserve(piece.el);
      pieces.delete(piece.el);
    }
    function focusPiece(event: FocusEvent) {
      const el = (event.target as HTMLElement).closest<HTMLElement>('[data-build-at]');
      const piece = el && pieces.get(el);
      if (piece) finish(piece);
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(now - previous, 60);
      previous = now;
      if (stopped.current || document.hidden) return;
      clock += dt;
      // Map preserves DOM order. Only the first unfinished, visible line of
      // each card can claim its writer, even if later cues are already due.
      const writingGroups = new Set<Element>();
      const pending = Array.from(pieces.values()).filter(piece => {
        if (!piece.visible) return false;
        if (piece.writer !== undefined) {
          if (writingGroups.has(piece.group)) return false;
          writingGroups.add(piece.group);
        }
        return piece.due <= clock && piece.el.dataset.buildState === 'waiting';
      }).sort((a,b) => Number(b.writer !== undefined) - Number(a.writer !== undefined) || a.due - b.due);
      for (const piece of pending) {
        if (jobs.size === count) break;
        if (piece.writer !== undefined && jobs.has(piece.writer)) continue;
        while (jobs.has(nextAgent)) nextAgent = (nextAgent + 1) % count;
        const agent = piece.writer ?? nextAgent;
        const typing = piece.el.matches('h1, h2, h3, [data-type-text]') ? createTypedReveal(piece.el) : undefined;
        piece.el.dataset.buildState = typing ? 'typing' : 'building';
        jobs.set(agent, { piece, start: clock, typing });
        nextAgent = (nextAgent + 1) % count;
      }
      const width = document.documentElement.clientWidth;
      const height = innerHeight;
      const smoothing = 1 - Math.exp(-dt / 85);
      cursors.forEach((cursor, i) => {
        const boxFrame = frames[i];
        const job = jobs.get(i);
        let x = REST[i][0] * width + Math.sin(clock / 1350 + i) * 14;
        let y = REST[i][1] * height + Math.cos(clock / 2100 + i) * 10;
        if (job) {
          const age = clock - job.start;
          const { piece } = job;
          const duration = job.typing?.duration ?? WIPE;
          if (!piece.visible || seen.has(piece.el) || age >= APPROACH + duration + HOLD) {
            finish(piece);
            boxFrame.hidden = true;
            jobs.delete(i);
          } else {
            const rect = piece.el.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, (age - APPROACH) / duration));
            const caret = job.typing?.draw(progress, rect);
            boxFrame.classList.toggle('has-caret', Boolean(caret));
            if (caret) {
              x = caret.x;
              y = caret.y;
              boxFrame.style.setProperty('--caret-x', (x - rect.left + 1) + 'px');
              boxFrame.style.setProperty('--caret-y', (caret.top + 1) + 'px');
              boxFrame.style.setProperty('--caret-height', caret.height + 'px');
              boxFrame.style.setProperty('--caret-color', CREW[i][1]);
            } else {
              x = rect.left + rect.width * progress;
              y = rect.top + Math.min(16, rect.height / 2);
              piece.el.style.setProperty('--build-cut', (100 * (1 - progress)) + '%');
            }
            boxFrame.hidden = false;
            Object.assign(boxFrame.style, { left: rect.x - 2 + 'px', top: rect.y - 2 + 'px',
              width: rect.width + 4 + 'px', height: rect.height + 4 + 'px' });
            boxFrame.dataset.label = CREW[i][0] + '  ' + Math.round(rect.width) + ' × ' + Math.round(rect.height);
          }
        }
        const pos = positions[i];
        pos[0] += (Math.max(3, Math.min(width - 70, x)) - pos[0]) * smoothing;
        pos[1] += (Math.max(15, Math.min(height - 50, y)) - pos[1]) * smoothing;
        cursor.style.transform = 'translate3d(' + pos[0] + 'px,' + pos[1] + 'px,0)';
      });
    }
    frame = requestAnimationFrame(tick);
    document.addEventListener('focusin', focusPiece);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('focusin', focusPiece);
      pieces.forEach(({el}) => {
        delete el.dataset.buildState;
        el.style.removeProperty('--build-cut');
        el.style.removeProperty('--typed-mask');
      });
      frames.forEach(el => { el.hidden = true; });
    };
  }, [count]);

  return <div ref={layer} aria-hidden="true" className={'swarm' + (paused ? ' paused' : '')}>
    {CREW.slice(0,count).map(([name]) => <div key={name} hidden className="selection-frame"><i /><i /><i /><i /></div>)}
    {CREW.slice(0,count).map(([name,color]) => <div key={name} className="crew-pointer" style={{ '--ink': color } as CSSProperties}>
      <MousePointer2 size={12} fill="currentColor" strokeWidth={1.2} />
      <span><Bot size={11} strokeWidth={2.2} />{name}</span>
    </div>)}
  </div>;
}
