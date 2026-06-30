'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Smile } from 'lucide-react';
import { Character } from '@/lib/types';

interface Props {
  onSend: (message: string) => void;
  isLoading: boolean;
  character: Character;
}

const QUICK_REPLIES = [
  "How are you? 💕",
  "Tell me something fun! ✨",
  "I need some cheering up 🥺",
  "What do you think about...",
];

export default function ChatInput({ onSend, isLoading, character }: Props) {
  const [input, setInput] = useState('');
  const [showQuick, setShowQuick] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isLoading) return;
    onSend(text);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  return (
    <div className="relative">
      {/* Quick replies */}
      {showQuick && (
        <motion.div
          className="absolute bottom-full left-0 right-0 mb-2 flex flex-wrap gap-2 p-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {QUICK_REPLIES.map((reply, i) => (
            <motion.button
              key={i}
              className="glass text-xs px-3 py-1.5 rounded-full text-gray-600 hover:shadow-md transition-all"
              style={{ borderColor: `${character.colorTheme.primary}40` }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setInput(reply);
                setShowQuick(false);
                textareaRef.current?.focus();
              }}
            >
              {reply}
            </motion.button>
          ))}
        </motion.div>
      )}

      <div className="glass rounded-2xl p-3 flex items-end gap-3 shadow-lg"
        style={{ borderColor: `${character.colorTheme.primary}30` }}>
        
        <button
          onClick={() => setShowQuick(!showQuick)}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 pb-1"
        >
          <Smile size={20} />
        </button>
        
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={`Say something to ${character.name}...`}
          rows={1}
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-300 resize-none outline-none text-sm leading-relaxed"
          style={{ maxHeight: 120 }}
          disabled={isLoading}
        />
        
        <motion.button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
          style={{
            background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})`,
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
        >
          <Send size={16} className="text-white" />
        </motion.button>
      </div>
    </div>
  );
}
