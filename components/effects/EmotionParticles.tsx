'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EmotionParticle } from '@/lib/types';
import { EMOTION_CONFIG } from '@/lib/emotions';
import { EmotionType } from '@/lib/types';

interface Props {
  emotion: EmotionType;
  trigger: number;
}

export default function EmotionParticles({ emotion, trigger }: Props) {
  const [particles, setParticles] = useState<EmotionParticle[]>([]);
  
  useEffect(() => {
    if (trigger === 0) return;
    const config = EMOTION_CONFIG[emotion];
    const newParticles: EmotionParticle[] = Array.from({ length: 5 }, (_, i) => ({
      id: `${trigger}-${i}`,
      emoji: config.particles[i % config.particles.length],
      x: 30 + Math.random() * 40,
      y: 20 + Math.random() * 30,
    }));
    setParticles(newParticles);
    const timer = setTimeout(() => setParticles([]), 2000);
    return () => clearTimeout(timer);
  }, [trigger, emotion]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute text-lg"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ y: 0, opacity: 1, scale: 0.5 }}
            animate={{ y: -60, opacity: 0, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            {p.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
