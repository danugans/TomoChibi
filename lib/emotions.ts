import { EmotionType } from './types';

export const EMOTION_CONFIG: Record<EmotionType, {
  label: string;
  emoji: string;
  color: string;
  bg: string;
  particles: string[];
  expression: string;
}> = {
  happy: {
    label: 'Happy',
    emoji: '😊',
    color: 'text-yellow-600',
    bg: 'bg-yellow-100',
    particles: ['⭐', '✨', '💫', '🌟'],
    expression: 'smile',
  },
  excited: {
    label: 'Excited',
    emoji: '🤩',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
    particles: ['🎉', '⚡', '🌟', '✨'],
    expression: 'excited',
  },
  sad: {
    label: 'Sad',
    emoji: '😢',
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    particles: ['💧', '🌧️', '💙', '☁️'],
    expression: 'sad',
  },
  angry: {
    label: 'Angry',
    emoji: '😤',
    color: 'text-red-600',
    bg: 'bg-red-100',
    particles: ['💢', '🔥', '⚡', '💥'],
    expression: 'angry',
  },
  anxious: {
    label: 'Anxious',
    emoji: '😰',
    color: 'text-purple-600',
    bg: 'bg-purple-100',
    particles: ['😥', '💦', '🌀', '❓'],
    expression: 'worried',
  },
  lonely: {
    label: 'Lonely',
    emoji: '🥺',
    color: 'text-indigo-600',
    bg: 'bg-indigo-100',
    particles: ['💔', '🌙', '⭐', '🕊️'],
    expression: 'sad',
  },
  embarrassed: {
    label: 'Shy',
    emoji: '😳',
    color: 'text-pink-600',
    bg: 'bg-pink-100',
    particles: ['🌸', '💕', '🍓', '🎀'],
    expression: 'embarrassed',
  },
  thinking: {
    label: 'Thinking',
    emoji: '🤔',
    color: 'text-teal-600',
    bg: 'bg-teal-100',
    particles: ['💭', '❓', '💡', '🔮'],
    expression: 'thinking',
  },
  neutral: {
    label: 'Calm',
    emoji: '😌',
    color: 'text-gray-600',
    bg: 'bg-gray-100',
    particles: ['🍃', '🌿', '💨', '☁️'],
    expression: 'neutral',
  },
};

const EMOTION_KEYWORDS: Record<EmotionType, string[]> = {
  happy: ['happy', 'great', 'awesome', 'wonderful', 'love', 'yay', 'glad', 'joy', 'fun', 'amazing', 'good', 'nice', 'best', 'perfect', 'fantastic'],
  excited: ['excited', 'omg', 'wow', 'cant wait', "can't wait", 'so cool', 'incredible', '!!', 'yes!', 'hyped', 'thrilled'],
  sad: ['sad', 'cry', 'unhappy', 'miss', 'hurt', 'pain', 'lost', 'broken', 'depressed', 'down', 'terrible', 'awful', 'miserable'],
  angry: ['angry', 'mad', 'furious', 'hate', 'annoying', 'frustrated', 'rage', 'ridiculous', 'stupid', 'ugh', 'wtf'],
  anxious: ['anxious', 'nervous', 'worried', 'scared', 'afraid', 'stress', 'panic', 'overwhelmed', 'fear', 'terrified', 'uncertain'],
  lonely: ['lonely', 'alone', 'nobody', 'no one', 'isolated', 'left out', 'missing', 'empty', 'abandoned'],
  embarrassed: ['embarrassed', 'blush', 'shy', 'awkward', 'cringe', 'umm', 'uhh', 'hehe', 'lol', 'blushes'],
  thinking: ['wonder', 'think', 'maybe', 'perhaps', 'question', 'curious', 'hmm', 'consider', 'what if', 'why'],
  neutral: [],
};

export function detectEmotion(text: string): EmotionType {
  const lower = text.toLowerCase();
  
  const scores: Partial<Record<EmotionType, number>> = {};
  
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    const count = keywords.filter(kw => lower.includes(kw)).length;
    if (count > 0) {
      scores[emotion as EmotionType] = count;
    }
  }
  
  if (Object.keys(scores).length === 0) return 'neutral';
  
  const topEmotion = Object.entries(scores).sort(([,a],[,b]) => b - a)[0];
  return topEmotion[0] as EmotionType;
}
