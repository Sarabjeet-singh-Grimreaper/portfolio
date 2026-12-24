import { useEffect, useState } from 'react';

export interface MediaPreferences {
  prefersReducedMotion: boolean;
  isSmallTouch: boolean;
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => {
    if (typeof window === 'undefined') {
      return { prefersReducedMotion: false, isSmallTouch: false };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.innerWidth < 768;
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
        isSmallTouch: coarseMq.matches && window.innerWidth < 768,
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
