import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BuildRevealProps {
  children: ReactNode;
  revealed: boolean;
  reducedMotion?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Animates element visibility strictly via GPU-composited transform & opacity.
 * Under prefers-reduced-motion, renders immediately visible with zero motion.
 */
export function BuildReveal({
  children,
  revealed,
  reducedMotion = false,
  delay = 0,
  className = '',
}: BuildRevealProps) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.22, y: 12 }}
      transition={{
        duration: 0.36,
        delay: revealed ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
