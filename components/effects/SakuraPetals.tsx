'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Petal {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  color: string;
}

const PETAL_COLORS = [
  'rgba(255,182,213,0.7)',
  'rgba(255,209,220,0.6)',
  'rgba(255,240,245,0.8)',
  'rgba(255,160,200,0.5)',
  'rgba(240,180,255,0.6)',
];

export default function SakuraPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const initial: Petal[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 10 + 6,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 10,
      rotation: Math.random() * 360,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));
    setPetals(initial);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map(petal => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: -20,
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(petal.id) * 80],
            rotate: [petal.rotation, petal.rotation + 720],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 20 20" fill={petal.color} xmlns="http://www.w3.org/2000/svg">
            <path d="M10,2 Q14,4 16,8 Q18,12 14,15 Q12,17 10,18 Q8,17 6,15 Q2,12 4,8 Q6,4 10,2 Z" />
            <path d="M10,18 Q12,16 14,13 Q16,10 14,7 Q12,4 10,2 Q10,10 10,18 Z" fill="rgba(255,255,255,0.3)" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
