'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/lib/store/useChatStore';
import { getCharacter } from '@/lib/characters';
import { detectEmotion, EMOTION_CONFIG } from '@/lib/emotions';
import { Message } from '@/lib/types';
import MessageBubble from './chat/MessageBubble';
import TypingIndicator from './chat/TypingIndicator';
import ChatInput from './chat/ChatInput';
import ChibiCharacter from './character/ChibiCharacter';
import EmotionParticles from './effects/EmotionParticles';
import { BookOpen, Shuffle, Settings } from 'lucide-react';
import Link from 'next/link';
import CharacterCard from './ui/CharacterCard';
import { CHARACTERS } from '@/lib/characters';

export default function ChatInterface() {
  const {
    messages, addMessage, selectedCharacterId, setCharacter,
    isTyping, setIsTyping, currentEmotion, setCurrentEmotion,
    characterExpression, setCharacterExpression,
    profile, saveSession, sessions,
  } = useChatStore();
  
  const character = getCharacter(selectedCharacterId);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [particleTrigger, setParticleTrigger] = useState(0);
  const [showCharPicker, setShowCharPicker] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<{role: string; content: string}[]>([]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Send greeting when character changes or first load
  useEffect(() => {
    if (messages.length === 0) {
      const greeting = character.greetings[Math.floor(Math.random() * character.greetings.length)];
      const greetingMsg: Message = {
        id: `greeting-${Date.now()}`,
        role: 'assistant',
        content: greeting,
        timestamp: new Date(),
        emotion: 'happy',
        characterId: character.id,
      };
      addMessage(greetingMsg);
      setConversationHistory([{ role: 'assistant', content: greeting }]);
    }
  }, [selectedCharacterId]);

  const handleSend = useCallback(async (text: string) => {
    const userEmotion = detectEmotion(text);
    const emotionConfig = EMOTION_CONFIG[userEmotion];
    
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
      emotion: userEmotion,
    };
    
    addMessage(userMessage);
    setCurrentEmotion(userEmotion);
    setCharacterExpression(emotionConfig.expression);
    setParticleTrigger(p => p + 1);
    
    const updatedHistory = [...conversationHistory, { role: 'user', content: text }];
    setIsTyping(true);
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory,
          characterId: selectedCharacterId,
          userProfile: profile,
        }),
      });
      
      const data = await res.json();
      const responseText = data.content || "Hmm... I'm not sure what to say! 🌸";
      const responseEmotion = data.emotion || 'happy';
      const emotionKey = (Object.keys(EMOTION_CONFIG).includes(responseEmotion) ? responseEmotion : 'neutral') as keyof typeof EMOTION_CONFIG;
      const responseExpr = EMOTION_CONFIG[emotionKey]?.expression || 'smile';
      
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
        emotion: responseEmotion,
        characterId: character.id,
      };
      
      addMessage(assistantMessage);
      setCurrentEmotion(responseEmotion);
      setCharacterExpression(responseExpr);
      setConversationHistory([...updatedHistory, { role: 'assistant', content: responseText }]);
      
    } catch (error) {
      const errMsg: Message = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: "Oops! Something went wrong on my end~ Please try again! 😅",
        timestamp: new Date(),
        emotion: 'embarrassed',
      };
      addMessage(errMsg);
    } finally {
      setIsTyping(false);
      setCharacterExpression('neutral');
    }
  }, [conversationHistory, selectedCharacterId, profile, character]);

  // Save session periodically
  useEffect(() => {
    if (messages.length > 4) {
      saveSession();
    }
  }, [messages.length]);

  const emotionInfo = EMOTION_CONFIG[currentEmotion];

  return (
    <div className="flex flex-col h-full relative">
      {/* Header */}
      <motion.div
        className="glass flex items-center justify-between px-4 py-3 rounded-2xl mb-3 shadow-sm"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex items-center gap-3">
          {/* Character switcher */}
          <div className="relative">
            <motion.button
              onClick={() => setShowCharPicker(!showCharPicker)}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm"
                style={{ background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})` }}
              >
                {character.emoji}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-700">{character.name}</p>
                <p className="text-xs text-gray-400">{character.title}</p>
              </div>
            </motion.button>
            
            <AnimatePresence>
              {showCharPicker && (
                <motion.div
                  className="absolute top-full left-0 mt-2 z-50 glass rounded-2xl p-3 shadow-xl grid grid-cols-2 gap-2 w-56"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  {CHARACTERS.map(c => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setCharacter(c.id);
                        setConversationHistory([]);
                        setShowCharPicker(false);
                      }}
                      className={`flex items-center gap-2 p-2 rounded-xl transition-all text-left ${
                        c.id === selectedCharacterId ? 'ring-1' : 'hover:bg-white/40'
                      }`}
                      style={c.id === selectedCharacterId ? { outline: `2px solid ${c.colorTheme.primary}`, background: `${c.colorTheme.primary}15` } : {}}
                    >
                      <span className="text-xl">{c.emoji}</span>
                      <div>
                        <p className="text-xs font-bold text-gray-700">{c.name}</p>
                        <p className="text-[10px] text-gray-400">{c.title}</p>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Online indicator */}
          <div className="flex items-center gap-1">
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs text-gray-400">Online</span>
          </div>
        </div>
        
        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Emotion indicator */}
          <AnimatePresence>
            {currentEmotion !== 'neutral' && (
              <motion.div
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${emotionInfo.bg} ${emotionInfo.color}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <span>{emotionInfo.emoji}</span>
                <span className="font-medium hidden sm:inline">{emotionInfo.label}</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <Link href="/journal">
            <motion.button
              className="glass w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <BookOpen size={16} />
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Character Display Area */}
      <motion.div
        className="flex flex-col items-center py-2 relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
      >
        <div className="relative">
          <ChibiCharacter
            character={character}
            emotion={currentEmotion}
            expression={characterExpression}
            isTyping={isTyping}
            size="md"
          />
          <EmotionParticles emotion={currentEmotion} trigger={particleTrigger} />
        </div>
        
        {/* Character name plate */}
        <motion.div
          className="glass px-4 py-1.5 rounded-full text-xs font-semibold -mt-2 shadow-sm"
          style={{ color: character.colorTheme.accent }}
        >
          {character.name} · {character.title}
        </motion.div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-1 py-4 space-y-1 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <MessageBubble
              key={msg.id}
              message={msg}
              character={character}
              nickname={profile?.nickname}
            />
          ))}
        </AnimatePresence>
        
        <AnimatePresence>
          {isTyping && <TypingIndicator character={character} />}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="pt-2">
        <ChatInput
          onSend={handleSend}
          isLoading={isTyping}
          character={character}
        />
      </div>
    </div>
  );
}
