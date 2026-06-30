'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/lib/store/useChatStore';
import { getCharacter } from '@/lib/characters';
import { EMOTION_CONFIG } from '@/lib/emotions';
import { EmotionType } from '@/lib/types';
import { format, isToday, isYesterday } from 'date-fns';
import { ArrowLeft, Search, Calendar, MessageCircle, Trash2 } from 'lucide-react';
import Link from 'next/link';
import SakuraPetals from '@/components/effects/SakuraPetals';
import AnimatedBackground from '@/components/effects/AnimatedBackground';

function formatSessionDate(date: Date): string {
  const d = new Date(date);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'MMM d, yyyy');
}

export default function JournalPage() {
  const { sessions, selectedCharacterId } = useChatStore();
  const character = getCharacter(selectedCharacterId);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = sessions.filter(s => {
    const q = search.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.messages.some(m => m.content.toLowerCase().includes(q))
    );
  });

  // Mood timeline data
  const moodTimeline = sessions.slice(0, 20).map(s => ({
    date: s.createdAt,
    mood: s.mood,
    config: EMOTION_CONFIG[s.mood as EmotionType] || EMOTION_CONFIG.neutral,
  }));

  return (
    <main className="min-h-screen relative overflow-hidden">
      <AnimatedBackground character={character} />
      <SakuraPetals />

      <div className="relative z-10 min-h-screen p-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/">
              <motion.button
                className="glass w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-700 shadow-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={18} />
              </motion.button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-700">Memory Journal</h1>
              <p className="text-xs text-gray-400">{sessions.length} conversations saved</p>
            </div>
          </motion.div>

          {/* Mood Timeline */}
          {moodTimeline.length > 0 && (
            <motion.div
              className="glass rounded-2xl p-4 mb-4 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={14} className="text-gray-400" />
                <span className="text-sm font-semibold text-gray-600">Mood Timeline</span>
              </div>
              
              <div className="flex items-end gap-1 h-16 overflow-x-auto no-scrollbar">
                {moodTimeline.reverse().map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex flex-col items-center gap-1 flex-shrink-0"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <div
                      className={`w-5 rounded-t-full ${item.config.bg} flex items-end justify-center`}
                      style={{ height: `${30 + Math.random() * 25}px` }}
                    >
                    </div>
                    <span className="text-xs" title={item.config.label}>{item.config.emoji}</span>
                  </motion.div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(EMOTION_CONFIG).slice(0, 5).map(([key, config]) => (
                  <div key={key} className="flex items-center gap-1">
                    <span className="text-xs">{config.emoji}</span>
                    <span className="text-[10px] text-gray-400">{config.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Search */}
          <motion.div
            className="glass rounded-2xl p-3 mb-4 flex items-center gap-3 shadow-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-300 outline-none"
            />
          </motion.div>

          {/* Sessions */}
          {filtered.length === 0 ? (
            <motion.div
              className="glass rounded-2xl p-8 text-center shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-4xl mb-3">📖</div>
              <p className="text-gray-500 font-semibold">No memories yet</p>
              <p className="text-xs text-gray-400 mt-1">Start chatting to create your first journal entry!</p>
              <Link href="/">
                <motion.button
                  className="mt-4 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-md"
                  style={{ background: `linear-gradient(135deg, ${character.colorTheme.primary}, ${character.colorTheme.accent})` }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Chatting 🌸
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {filtered.map((session, i) => {
                  const char = getCharacter(session.characterId);
                  const emotionConfig = EMOTION_CONFIG[session.mood as EmotionType] || EMOTION_CONFIG.neutral;
                  const isExpanded = expandedId === session.id;
                  
                  return (
                    <motion.div
                      key={session.id}
                      className="glass rounded-2xl overflow-hidden shadow-sm"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <button
                        className="w-full p-4 text-left"
                        onClick={() => setExpandedId(isExpanded ? null : session.id)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                              style={{ background: `linear-gradient(135deg, ${char.colorTheme.primary}, ${char.colorTheme.accent})` }}
                            >
                              {char.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-700 truncate">{session.title}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs text-gray-400">{formatSessionDate(session.createdAt)}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${emotionConfig.bg} ${emotionConfig.color}`}>
                                  {emotionConfig.emoji} {emotionConfig.label}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <div className="flex items-center gap-1 text-gray-400">
                              <MessageCircle size={12} />
                              <span className="text-xs">{session.messages.length}</span>
                            </div>
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              className="text-gray-400 text-xs ml-1"
                            >
                              ▼
                            </motion.span>
                          </div>
                        </div>
                      </button>
                      
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-white/30"
                          >
                            <div className="p-4 space-y-2 max-h-60 overflow-y-auto">
                              {session.messages.map(msg => (
                                <div
                                  key={msg.id}
                                  className={`text-xs p-2 rounded-xl ${
                                    msg.role === 'user'
                                      ? 'ml-8 text-white text-right'
                                      : 'mr-8 bg-white/70 text-gray-600'
                                  }`}
                                  style={msg.role === 'user' ? {
                                    background: `linear-gradient(135deg, ${char.colorTheme.primary}, ${char.colorTheme.accent})`
                                  } : {}}
                                >
                                  {msg.content}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
