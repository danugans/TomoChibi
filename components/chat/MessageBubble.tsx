'use client';

import { motion } from 'framer-motion';
import { Message } from '@/lib/types';
import { EMOTION_CONFIG } from '@/lib/emotions';
import { EmotionType } from '@/lib/types';
import { Character } from '@/lib/types';
import { format } from 'date-fns';

interface Props {
  message: Message;
  character: Character;
  nickname?: string;
}

export default function MessageBubble({ message, character, nickname }: Props) {
  const isUser = message.role === 'user';
  const emotion = message.emotion as EmotionType | undefined;
  const emotionConfig = emotion ? EMOTION_CONFIG[emotion] : null;

  const userBubbleStyle = {
    background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})`,
  };
  
  const aiBubbleStyle = {
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.6)',
  };

  return (
    <motion.div
      className={`flex items-end gap-2 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 mb-1"
          style={{ background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})` }}
        >
          {character.emoji}
        </div>
      )}
      
      <div className={`flex flex-col gap-1 max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <span className="text-xs text-gray-400 px-2">
          {isUser ? (nickname || 'You') : character.name}
        </span>
        
        <div className="relative">
          <motion.div
            className={`relative px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              isUser ? 'rounded-br-sm text-white' : 'rounded-bl-sm text-gray-700'
            }`}
            style={isUser ? userBubbleStyle : aiBubbleStyle}
          >
            {message.content}
          </motion.div>
        </div>
        
        <div className={`flex items-center gap-2 px-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          <span className="text-[10px] text-gray-300">
            {format(new Date(message.timestamp), 'h:mm a')}
          </span>
          {emotionConfig && emotion !== 'neutral' && (
            <motion.span
              className={`text-[10px] px-2 py-0.5 rounded-full ${emotionConfig.bg} ${emotionConfig.color} font-medium`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              {emotionConfig.emoji} {emotionConfig.label}
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
