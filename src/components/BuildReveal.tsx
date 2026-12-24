import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BuildRevealProps {
  children: ReactNode;
  revealed: boolean;
  delay?: number;
  className?: string;
}

/**
 * Animates element visibility strictly via GPU-composited transform & opacity.
 * Snaps cleanly into full visibility when visited by the agent choreography
 * or scrolled into view, and resets smoothly when Replay is triggered.
 */
export function BuildReveal({
  children,
  revealed,
  delay = 0,
  className = '',
}: BuildRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.16, y: 16 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.16, y: 16 }}
      transition={{
        duration: 0.42,
        delay: revealed ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
