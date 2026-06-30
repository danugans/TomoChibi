import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Message, ChatSession, UserProfile, EmotionType } from '../types';
import { CHARACTERS } from '../characters';

interface ChatStore {
  // Profile
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  
  // Character
  selectedCharacterId: string;
  setCharacter: (id: string) => void;
  
  // Messages
  messages: Message[];
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  
  // Sessions/Journal
  sessions: ChatSession[];
  saveSession: () => void;
  
  // UI State
  isTyping: boolean;
  setIsTyping: (v: boolean) => void;
  currentEmotion: EmotionType;
  setCurrentEmotion: (e: EmotionType) => void;
  characterExpression: string;
  setCharacterExpression: (e: string) => void;
  
  // Onboarding
  hasCompletedOnboarding: boolean;
  setOnboardingComplete: () => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) => set(state => ({
        profile: state.profile ? { ...state.profile, ...updates } : null
      })),
      
      selectedCharacterId: CHARACTERS[0].id,
      setCharacter: (id) => {
        set({ selectedCharacterId: id, messages: [] });
      },
      
      messages: [],
      addMessage: (message) => set(state => ({
        messages: [...state.messages, message],
        profile: state.profile ? {
          ...state.profile,
          totalMessages: state.profile.totalMessages + 1,
        } : null,
      })),
      clearMessages: () => set({ messages: [] }),
      
      sessions: [],
      saveSession: () => {
        const state = get();
        if (state.messages.length < 2) return;
        
        const character = CHARACTERS.find(c => c.id === state.selectedCharacterId);
        const firstUserMsg = state.messages.find(m => m.role === 'user');
        const session: ChatSession = {
          id: Date.now().toString(),
          characterId: state.selectedCharacterId,
          messages: state.messages,
          createdAt: state.messages[0]?.timestamp || new Date(),
          updatedAt: new Date(),
          mood: state.currentEmotion,
          title: firstUserMsg?.content.slice(0, 40) || `Chat with ${character?.name}`,
        };
        
        set(state => ({ sessions: [session, ...state.sessions].slice(0, 50) }));
      },
      
      isTyping: false,
      setIsTyping: (v) => set({ isTyping: v }),
      currentEmotion: 'neutral',
      setCurrentEmotion: (e) => set({ currentEmotion: e }),
      characterExpression: 'neutral',
      setCharacterExpression: (e) => set({ characterExpression: e }),
      
      hasCompletedOnboarding: false,
      setOnboardingComplete: () => set({ hasCompletedOnboarding: true }),
    }),
    {
      name: 'chibi-companion-store',
      partialize: (state) => ({
        profile: state.profile,
        selectedCharacterId: state.selectedCharacterId,
        sessions: state.sessions,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
      }),
    }
  )
);
