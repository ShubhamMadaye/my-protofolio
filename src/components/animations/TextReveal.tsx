'use client';

import { motion, Variants } from 'framer-motion';

interface TextRevealProps {
  text: string[];
  className?: string;
}

export function TextReveal({ text, className = '' }: TextRevealProps) {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {text.map((line, index) => (
        <div key={index} className="overflow-hidden">
          <motion.h1 variants={child} className="inline-block">
            {line}
          </motion.h1>
        </div>
      ))}
    </motion.div>
  );
}
