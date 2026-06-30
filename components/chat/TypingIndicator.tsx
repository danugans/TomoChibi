'use client';

import { motion } from 'framer-motion';
import { Character } from '@/lib/types';

interface Props {
  character: Character;
}

export default function TypingIndicator({ character }: Props) {
  return (
    <motion.div
      className="flex items-end gap-2 mb-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})` }}
      >
        {character.emoji}
      </div>
      
      <div className="glass px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{ background: character.colorTheme.primary }}
              animate={{ y: [0, -5, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
