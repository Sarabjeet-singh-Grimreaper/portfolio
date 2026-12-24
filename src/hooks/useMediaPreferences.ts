import { useEffect, useState } from 'react';

export interface MediaPreferences {
  prefersReducedMotion: boolean;
  isSmallTouch: boolean;
}

/**
 * Exposes browser motion & viewport hints without silently disabling
 * the Live Multi-Agent Build overlay — users control playback explicitly
 * through AgentControlBar (AGENTS ON/OFF & REPLAY).
 */
export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => {
    if (typeof window === 'undefined') {
      return { prefersReducedMotion: false, isSmallTouch: false };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrow = window.innerWidth < 640;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    return {
      prefersReducedMotion: reduced,
      isSmallTouch: coarse && narrow,
    };
  });

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(pointer: coarse)');

    const update = () => {
      setPrefs({
        prefersReducedMotion: motionMq.matches,
        isSmallTouch: coarseMq.matches && window.innerWidth < 640,
      });
    };

    update();
    motionMq.addEventListener('change', update);
    coarseMq.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      motionMq.removeEventListener('change', update);
      coarseMq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return prefs;
}
