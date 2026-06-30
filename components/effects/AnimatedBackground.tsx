'use client';

import { motion } from 'framer-motion';
import { Character } from '@/lib/types';

interface Props {
  character: Character;
}

export default function AnimatedBackground({ character }: Props) {
  const gradients: Record<string, string[]> = {
    sakura: ['#ffeef8', '#fff0f5', '#ffe4ef', '#fff8fc'],
    luna: ['#f5f0ff', '#f0ebff', '#ece4ff', '#f8f5ff'],
    kira: ['#efffef', '#f0fff4', '#e8fef0', '#f5fffA'],
    yuki: ['#eff8ff', '#f0f9ff', '#e8f4ff', '#f0f8ff'],
  };

  const colors = gradients[character.id] || gradients.sakura;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient base */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `radial-gradient(ellipse at 20% 20%, ${colors[0]} 0%, ${colors[1]} 40%, ${colors[2]} 100%)`,
            `radial-gradient(ellipse at 80% 80%, ${colors[1]} 0%, ${colors[2]} 40%, ${colors[3]} 100%)`,
            `radial-gradient(ellipse at 50% 10%, ${colors[2]} 0%, ${colors[0]} 40%, ${colors[1]} 100%)`,
            `radial-gradient(ellipse at 20% 20%, ${colors[0]} 0%, ${colors[1]} 40%, ${colors[2]} 100%)`,
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      {/* Soft floating orbs */}
      {[
        { size: 300, x: '10%', y: '20%', color: character.colorTheme.primary, delay: 0 },
        { size: 200, x: '70%', y: '60%', color: character.colorTheme.secondary, delay: 2 },
        { size: 250, x: '40%', y: '80%', color: character.colorTheme.accent, delay: 4 },
        { size: 180, x: '85%', y: '10%', color: character.colorTheme.primary, delay: 1 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color}22 0%, transparent 70%)`,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.2, 0.9, 1.1, 1],
            x: [-20, 20, -10, 15, -20],
            y: [-10, 15, -20, 10, -10],
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay,
          }}
        />
      ))}
      
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          opacity: 0.4,
        }}
      />
    </div>
  );
}
