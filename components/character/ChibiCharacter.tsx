'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Character, EmotionType } from '@/lib/types';

interface ChibiCharacterProps {
  character: Character;
  emotion: EmotionType;
  expression: string;
  isTyping?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const expressionColors: Record<string, { cheeks: string; eyes: string; mouth: string }> = {
  smile: { cheeks: 'rgba(255,150,180,0.6)', eyes: '#2d2d2d', mouth: 'M48,72 Q58,82 68,72' },
  sad: { cheeks: 'rgba(150,180,255,0.4)', eyes: '#4466aa', mouth: 'M48,78 Q58,70 68,78' },
  excited: { cheeks: 'rgba(255,180,100,0.5)', eyes: '#ff6b00', mouth: 'M45,70 Q58,85 71,70' },
  angry: { cheeks: 'rgba(255,100,100,0.4)', eyes: '#cc0000', mouth: 'M48,76 Q58,70 68,76' },
  worried: { cheeks: 'rgba(180,150,255,0.4)', eyes: '#6644aa', mouth: 'M50,76 Q58,74 66,76' },
  embarrassed: { cheeks: 'rgba(255,100,150,0.7)', eyes: '#aa3366', mouth: 'M50,73 Q58,78 66,73' },
  thinking: { cheeks: 'rgba(100,200,200,0.3)', eyes: '#226688', mouth: 'M50,74 Q58,76 66,74' },
  neutral: { cheeks: 'rgba(255,150,180,0.3)', eyes: '#2d2d2d', mouth: 'M50,74 Q58,78 66,74' },
};

export default function ChibiCharacter({ character, emotion, expression, isTyping, size = 'md' }: ChibiCharacterProps) {
  const expr = expressionColors[expression] || expressionColors.neutral;
  
  const sizeMap = {
    sm: 120,
    md: 180,
    lg: 240,
  };
  
  const svgSize = sizeMap[size];
  const isHappy = ['happy', 'excited'].includes(emotion);
  const isSad = ['sad', 'lonely'].includes(emotion);

  // Character-specific colors
  const colors = {
    sakura: { hair: '#FF9EC4', skin: '#FFE4D6', outfit: '#FF85B3', bow: '#FF5C97', detail: '#FFC4DC' },
    luna: { hair: '#9B6DFF', skin: '#F0E6FF', outfit: '#A78BFA', bow: '#7C3AED', detail: '#C4B5FD' },
    kira: { hair: '#4ADE80', skin: '#E6FFE6', outfit: '#34D399', bow: '#059669', detail: '#86EFAC' },
    yuki: { hair: '#60A5FA', skin: '#E6F3FF', outfit: '#93C5FD', bow: '#2563EB', detail: '#BAE6FD' },
  };
  
  const charColors = colors[character.id as keyof typeof colors] || colors.sakura;

  return (
    <motion.div
      className="relative flex items-center justify-center select-none"
      style={{ width: svgSize, height: svgSize }}
      animate={isTyping ? { scale: [1, 1.02, 1] } : {}}
      transition={{ duration: 0.6, repeat: isTyping ? Infinity : 0 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 120 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shadow */}
          <ellipse cx="60" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.08)" />
          
          {/* Body / Outfit */}
          <motion.g
            animate={{ scaleY: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 100px' }}
          >
            {/* Dress/outfit body */}
            <path
              d={`M35,95 Q35,120 42,130 L78,130 Q85,120 85,95 L80,88 Q60,95 40,88 Z`}
              fill={charColors.outfit}
            />
            {/* Outfit highlight */}
            <path
              d={`M40,90 Q60,96 80,90 L78,95 Q60,100 42,95 Z`}
              fill={charColors.detail}
              opacity="0.5"
            />
            {/* Collar */}
            <path d="M48,87 L60,93 L72,87 L68,84 L60,88 L52,84 Z" fill="white" opacity="0.8" />
          </motion.g>

          {/* Arms */}
          <motion.g
            animate={isHappy ? { rotate: [0, 10, 0, -5, 0] } : {}}
            transition={{ duration: 1.5, repeat: isHappy ? 2 : 0 }}
            style={{ transformOrigin: '35px 95px' }}
          >
            <ellipse cx="30" cy="100" rx="8" ry="14" fill={charColors.skin} transform="rotate(-10 30 100)" />
            <circle cx="26" cy="112" r="5" fill={charColors.skin} />
          </motion.g>
          <ellipse cx="90" cy="100" rx="8" ry="14" fill={charColors.skin} transform="rotate(10 90 100)" />
          <circle cx="94" cy="112" r="5" fill={charColors.skin} />

          {/* Legs */}
          <rect x="46" y="125" width="10" height="12" rx="5" fill={charColors.skin} />
          <rect x="64" y="125" width="10" height="12" rx="5" fill={charColors.skin} />
          {/* Shoes */}
          <ellipse cx="51" cy="137" rx="7" ry="4" fill={charColors.bow} />
          <ellipse cx="69" cy="137" rx="7" ry="4" fill={charColors.bow} />

          {/* Neck */}
          <rect x="54" y="82" width="12" height="10" rx="4" fill={charColors.skin} />

          {/* Head */}
          <motion.g
            animate={{ rotate: isTyping ? [0, -3, 3, 0] : [0, 1, -1, 0] }}
            transition={{ duration: isTyping ? 0.8 : 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 55px' }}
          >
            {/* Head base */}
            <circle cx="60" cy="52" r="32" fill={charColors.skin} />
            
            {/* Ears */}
            <circle cx="29" cy="52" r="6" fill={charColors.skin} />
            <circle cx="91" cy="52" r="6" fill={charColors.skin} />
            
            {/* Hair base */}
            <path
              d={`M28,40 Q30,18 60,16 Q90,18 92,40 Q88,28 80,25 Q70,20 60,20 Q50,20 40,25 Q32,28 28,40 Z`}
              fill={charColors.hair}
            />
            
            {/* Hair side pieces */}
            <path d="M28,35 Q22,45 25,60 Q30,48 32,42 Z" fill={charColors.hair} />
            <path d="M92,35 Q98,45 95,60 Q90,48 88,42 Z" fill={charColors.hair} />
            
            {/* Hair front bang */}
            <path d="M34,28 Q40,18 60,16 Q80,18 86,28 Q78,22 60,22 Q42,22 34,28 Z" fill={charColors.detail} opacity="0.7" />
            
            {/* Hair strand highlights */}
            <path d="M45,18 Q47,22 46,26" stroke={charColors.detail} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M60,16 Q61,20 60,25" stroke={charColors.detail} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M75,18 Q73,22 74,26" stroke={charColors.detail} strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Accessories - bow or star depending on character */}
            {character.id === 'sakura' && (
              <g transform="translate(84,22)">
                <path d="M0,5 L-4,0 L0,-5 L4,0 Z M5,0 L0,-4 L-5,0 L0,4 Z" fill={charColors.bow} />
                <circle cx="0" cy="0" r="2.5" fill={charColors.detail} />
              </g>
            )}
            {character.id === 'luna' && (
              <g transform="translate(84,22)">
                <path d="M0,-6 Q6,0 0,6 Q-2,0 0,-6 Z" fill={charColors.bow} />
                <circle cx="0" cy="0" r="2" fill={charColors.detail} />
              </g>
            )}
            {character.id === 'kira' && (
              <g transform="translate(84,22)">
                <polygon points="0,-6 1.7,-2.3 5.7,-1.8 2.9,1.2 3.5,5.1 0,3 -3.5,5.1 -2.9,1.2 -5.7,-1.8 -1.7,-2.3" fill={charColors.bow} />
              </g>
            )}
            {character.id === 'yuki' && (
              <g transform="translate(84,22)">
                <path d="M0,-6 L1,0 L6,0 L1.5,4 L3,9 L0,5 L-3,9 L-1.5,4 L-6,0 L-1,0 Z" fill={charColors.bow} opacity="0.8" />
              </g>
            )}
            
            {/* Blush cheeks */}
            <motion.ellipse
              cx="40" cy="62" rx="8" ry="5"
              fill={expr.cheeks}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.ellipse
              cx="80" cy="62" rx="8" ry="5"
              fill={expr.cheeks}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            
            {/* Eyes */}
            <motion.g
              animate={{ scaleY: [1, 0.05, 1] }}
              transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              style={{ transformOrigin: '60px 55px' }}
            >
              {/* Left eye */}
              <ellipse cx="46" cy="54" rx="7" ry={expression === 'sad' ? 5 : 7} fill={expr.eyes} />
              <circle cx="44" cy="52" r="2.5" fill="white" />
              <circle cx="49" cy="56" r="1.5" fill="white" opacity="0.7" />
              
              {/* Left eye shine */}
              <circle cx="43" cy="51" r="2" fill="white" />
              
              {/* Right eye */}
              <ellipse cx="74" cy="54" rx="7" ry={expression === 'sad' ? 5 : 7} fill={expr.eyes} />
              <circle cx="72" cy="52" r="2.5" fill="white" />
              <circle cx="77" cy="56" r="1.5" fill="white" opacity="0.7" />
              <circle cx="71" cy="51" r="2" fill="white" />
            </motion.g>
            
            {/* Eyelashes */}
            <line x1="40" y1="48" x2="38" y2="46" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="46" y1="47" x2="46" y2="44" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="52" y1="48" x2="54" y2="46" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="48" x2="66" y2="46" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="74" y1="47" x2="74" y2="44" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="80" y1="48" x2="82" y2="46" stroke={expr.eyes} strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Nose */}
            <path d="M58,64 Q60,66 62,64" stroke="rgba(200,130,130,0.5)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            
            {/* Mouth */}
            <motion.path
              d={expr.mouth}
              stroke={expression === 'sad' ? '#6688BB' : 'rgba(220,100,130,0.8)'}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              animate={isHappy ? { d: ['M45,72 Q58,84 71,72', 'M45,70 Q58,86 71,70', 'M45,72 Q58,84 71,72'] } : {}}
              transition={{ duration: 1, repeat: isHappy ? Infinity : 0 }}
            />
            
            {/* Sad tears */}
            <AnimatePresence>
              {isSad && (
                <>
                  <motion.ellipse
                    cx="40" cy="65"
                    rx="2" ry="3"
                    fill="#88AEFF"
                    initial={{ y: 0, opacity: 0, scaleY: 0 }}
                    animate={{ y: [0, 10, 20], opacity: [0, 1, 0], scaleY: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  />
                  <motion.ellipse
                    cx="80" cy="65"
                    rx="2" ry="3"
                    fill="#88AEFF"
                    initial={{ y: 0, opacity: 0, scaleY: 0 }}
                    animate={{ y: [0, 10, 20], opacity: [0, 1, 0], scaleY: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
                  />
                </>
              )}
            </AnimatePresence>

            {/* Thinking sweat drop */}
            <AnimatePresence>
              {expression === 'thinking' && (
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                >
                  <path d="M88,32 Q90,25 86,28 Z" fill="#88CCFF" />
                  <circle cx="87" cy="28" r="3" fill="#88CCFF" />
                </motion.g>
              )}
            </AnimatePresence>
          </motion.g>

          {/* Typing indicator dots above head */}
          <AnimatePresence>
            {isTyping && (
              <motion.g
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
              >
                <rect x="44" y="8" width="32" height="14" rx="7" fill="white" opacity="0.9" />
                {[0,1,2].map(i => (
                  <motion.circle
                    key={i}
                    cx={52 + i * 8} cy={15} r={2.5}
                    fill={charColors.outfit}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </motion.div>
    </motion.div>
  );
}
