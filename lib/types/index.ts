export type EmotionType = 
  | 'happy' 
  | 'sad' 
  | 'angry' 
  | 'anxious' 
  | 'lonely' 
  | 'excited' 
  | 'embarrassed' 
  | 'thinking' 
  | 'neutral';

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  personality: string;
  colorTheme: {
    primary: string;
    secondary: string;
    accent: string;
    gradient: string;
    bubble: string;
    glow: string;
  };
  greetings: string[];
  promptTemplate: string;
  emoji: string;
  voiceStyle: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  emotion?: EmotionType;
  characterId?: string;
}

export interface ChatSession {
  id: string;
  characterId: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  mood: EmotionType;
  title: string;
}

export interface UserProfile {
  nickname: string;
  favoriteTopics: string[];
  selectedCharacterId: string;
  totalMessages: number;
  createdAt: Date;
}

export interface EmotionParticle {
  id: string;
  emoji: string;
  x: number;
  y: number;
}
