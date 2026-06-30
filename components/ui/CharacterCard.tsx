'use client';

import { motion } from 'framer-motion';
import { Character } from '@/lib/types';
import ChibiCharacter from '@/components/character/ChibiCharacter';

interface Props {
  character: Character;
  isSelected: boolean;
  onClick: () => void;
}

export default function CharacterCard({ character, isSelected, onClick }: Props) {
  return (
    <motion.div
      onClick={onClick}
      className="relative cursor-pointer rounded-2xl p-4 transition-all"
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${character.colorTheme.primary}20, ${character.colorTheme.secondary}30)`
          : 'rgba(255,255,255,0.6)',
        border: isSelected
          ? `2px solid ${character.colorTheme.primary}60`
          : '2px solid rgba(255,255,255,0.6)',
        backdropFilter: 'blur(10px)',
        boxShadow: isSelected ? `0 4px 20px ${character.colorTheme.glow}` : undefined,
      }}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {isSelected && (
        <motion.div
          className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white"
          style={{ background: character.colorTheme.primary }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          ✓
        </motion.div>
      )}
      
      <div className="flex flex-col items-center gap-2">
        <ChibiCharacter
          character={character}
          emotion="happy"
          expression={isSelected ? 'smile' : 'neutral'}
          size="sm"
        />
        
        <div className="text-center">
          <h3 className="font-bold text-gray-700 text-sm">{character.name}</h3>
          <p className="text-xs text-gray-400">{character.title}</p>
        </div>
      </div>
    </motion.div>
  );
}
