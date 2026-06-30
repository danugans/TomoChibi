'use client';

import { useEffect, useState } from 'react';
import { useChatStore } from '@/lib/store/useChatStore';
import { getCharacter } from '@/lib/characters';
import SakuraPetals from '@/components/effects/SakuraPetals';
import AnimatedBackground from '@/components/effects/AnimatedBackground';
import OnboardingModal from '@/components/OnboardingModal';
import ChatInterface from '@/components/ChatInterface';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { hasCompletedOnboarding, selectedCharacterId } = useChatStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fff0f5' }}>
        <motion.div
          className="text-4xl"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          🌸
        </motion.div>
      </div>
    );
  }

  const character = getCharacter(selectedCharacterId);

  return (
    <main className="relative overflow-hidden h-[100dvh]">
      <AnimatedBackground character={character} />
      <SakuraPetals />

      {!hasCompletedOnboarding && <OnboardingModal />}

      <div className="relative z-10 h-[100dvh] flex items-center justify-center sm:p-4">
        <motion.div
          className="glass w-full h-[100dvh] sm:h-[92vh] sm:max-w-md sm:rounded-3xl rounded-none p-3 sm:p-4 shadow-2xl flex flex-col overflow-hidden"
          style={{
            border: `1px solid ${character.colorTheme.primary}30`,
            boxShadow: `0 20px 60px ${character.colorTheme.glow}, 0 4px 20px rgba(0,0,0,0.06)`,
          }}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <ChatInterface />
        </motion.div>
      </div>
    </main>
  );
}