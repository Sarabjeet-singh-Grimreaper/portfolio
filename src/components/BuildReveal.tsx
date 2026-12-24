import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BuildRevealProps {
  children: ReactNode;
  revealed: boolean;
  reducedMotion: boolean;
  delay?: number;
  className?: string;
}

export function BuildReveal({
  children,
  revealed,
  reducedMotion,
  delay = 0,
  className = '',
}: BuildRevealProps) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.14, y: 18 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.14, y: 18 }}
      transition={{
        duration: 0.48,
        delay: revealed ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
