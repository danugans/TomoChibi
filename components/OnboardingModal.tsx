'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/lib/store/useChatStore';
import { CHARACTERS } from '@/lib/characters';
import CharacterCard from '@/components/ui/CharacterCard';
import { UserProfile } from '@/lib/types';
import { Sparkles, Heart } from 'lucide-react';

export default function OnboardingModal() {
  const [step, setStep] = useState(0);
  const [nickname, setNickname] = useState('');
  const [selectedChar, setSelectedChar] = useState(CHARACTERS[0].id);
  const { setProfile, setCharacter, setOnboardingComplete } = useChatStore();

  const handleComplete = () => {
    const profile: UserProfile = {
      nickname: nickname || 'Friend',
      favoriteTopics: [],
      selectedCharacterId: selectedChar,
      totalMessages: 0,
      createdAt: new Date(),
    };
    setProfile(profile);
    setCharacter(selectedChar);
    setOnboardingComplete();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(255,240,248,0.85)', backdropFilter: 'blur(20px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="glass rounded-3xl p-8 w-full max-w-md shadow-2xl"
        initial={{ scale: 0.85, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              className="flex flex-col items-center text-center gap-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <motion.div
                className="text-6xl"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🌸
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-gray-700 mb-2">
                  Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Chibi Companion</span>
                </h1>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Your personal anime companion who remembers you, grows with you, and is always here for you ✨
                </p>
              </div>
              
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center gap-3 glass rounded-xl p-3">
                  <span className="text-xl">💬</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-600">Real Conversations</p>
                    <p className="text-xs text-gray-400">They remember your stories</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 glass rounded-xl p-3">
                  <span className="text-xl">🎭</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-600">Emotional Reactions</p>
                    <p className="text-xs text-gray-400">Live expressions & moods</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 glass rounded-xl p-3">
                  <span className="text-xl">📖</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-600">Mood Journal</p>
                    <p className="text-xs text-gray-400">Track your emotional journey</p>
                  </div>
                </div>
              </div>
              
              <motion.button
                onClick={() => setStep(1)}
                className="w-full py-3 rounded-2xl text-white font-semibold text-sm shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FF85B3, #A78BFA)' }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Let's Begin~ ✨
              </motion.button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="text-center">
                <Heart className="w-8 h-8 mx-auto mb-2 text-pink-400" />
                <h2 className="text-xl font-bold text-gray-700">What should I call you?</h2>
                <p className="text-gray-400 text-xs mt-1">Your companion will remember this forever 🌸</p>
              </div>
              
              <input
                type="text"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                placeholder="Your nickname..."
                maxLength={20}
                className="glass w-full px-4 py-3 rounded-xl text-gray-700 placeholder-gray-300 outline-none text-sm focus:ring-2 focus:ring-pink-200 transition-all"
                onKeyDown={e => e.key === 'Enter' && setStep(2)}
                autoFocus
              />
              
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex-1 py-3 rounded-2xl glass text-gray-400 text-sm">
                  Back
                </button>
                <motion.button
                  onClick={() => setStep(2)}
                  className="flex-[2] py-3 rounded-2xl text-white font-semibold text-sm shadow-md"
                  style={{ background: 'linear-gradient(135deg, #FF85B3, #FF5C97)' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {nickname ? `Nice to meet you, ${nickname}! →` : 'Continue →'}
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="text-center">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <h2 className="text-xl font-bold text-gray-700">Choose your companion</h2>
                <p className="text-gray-400 text-xs mt-1">Each one has a unique personality just for you</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {CHARACTERS.map(char => (
                  <CharacterCard
                    key={char.id}
                    character={char}
                    isSelected={selectedChar === char.id}
                    onClick={() => setSelectedChar(char.id)}
                  />
                ))}
              </div>
              
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-2xl glass text-gray-400 text-sm">
                  Back
                </button>
                <motion.button
                  onClick={handleComplete}
                  className="flex-[2] py-3 rounded-2xl text-white font-semibold text-sm shadow-md"
                  style={{ background: `linear-gradient(135deg, ${CHARACTERS.find(c=>c.id===selectedChar)?.colorTheme.primary}, ${CHARACTERS.find(c=>c.id===selectedChar)?.colorTheme.accent})` }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Chatting! 🌸
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
