# 🌸 Chibi Companion AI

A premium anime companion web application with visual novel-style interactions, emotional AI responses, and adorable animated chibi characters.

## ✨ Features

- **4 Unique Anime Companions** — Sakura (sunshine), Luna (dreamy), Kira (electric), Yuki (gentle)
- **Emotion Detection** — Analyzes messages to detect 9 emotions and updates character expressions
- **Animated Chibi Characters** — Hand-crafted SVG characters with idle animations, blinking, breathing, emotional reactions
- **Visual Novel UI** — Glassmorphism panels, sakura petals, animated gradient backgrounds
- **LINE-Style Chat Bubbles** — With emotion badges and timestamps
- **Memory Journal** — Saves conversations with mood timeline visualization
- **Mood Timeline** — Visual chart of your emotional journey
- **Quick Replies** — Tap-to-send common messages
- **Onboarding Flow** — Personalized nickname + character selection
- **Mobile-First** — Responsive design optimized for all screens

## 🚀 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Zustand** — State management with persistence
- **Anthropic Claude API** — AI responses (claude-sonnet-4-6)
- **date-fns** — Date formatting

## 🎨 Design System

- Japanese pastel color palette (sakura pink, lavender, mint, sky blue)
- Glassmorphism cards with backdrop blur
- Floating sakura petals effect
- Animated radial gradient backgrounds
- Rounded, soft UI components

## 📁 Folder Structure

```
chibi-companion/
├── app/
│   ├── api/chat/route.ts      # AI chat endpoint
│   ├── journal/page.tsx        # Mood journal
│   ├── layout.tsx
│   └── page.tsx               # Main chat
├── components/
│   ├── character/
│   │   └── ChibiCharacter.tsx  # Animated SVG chibi
│   ├── chat/
│   │   ├── ChatInput.tsx
│   │   ├── MessageBubble.tsx
│   │   └── TypingIndicator.tsx
│   ├── effects/
│   │   ├── AnimatedBackground.tsx
│   │   ├── EmotionParticles.tsx
│   │   └── SakuraPetals.tsx
│   ├── ui/CharacterCard.tsx
│   ├── ChatInterface.tsx
│   └── OnboardingModal.tsx
├── lib/
│   ├── characters.ts           # Character definitions
│   ├── emotions.ts             # Emotion detection
│   ├── store/useChatStore.ts   # Zustand store
│   └── types/index.ts
```

## ⚙️ Setup

1. **Clone the repo** and install:
```bash
npm install
```

2. **Add your API key** in `.env.local`:
```
ANTHROPIC_API_KEY=your_key_here
```

3. **Run dev server:**
```bash
npm run dev
```

4. **Deploy to Vercel:**
```bash
vercel --prod
```

Add `ANTHROPIC_API_KEY` to your Vercel environment variables.

## 🎭 Characters

| Name | Personality | Theme |
|------|------------|-------|
| Sakura 🌸 | Bubbly, warm, encouraging | Pink |
| Luna 🌙 | Dreamy, wise, poetic | Purple |
| Kira ⚡ | Fierce, playful, competitive | Green |
| Yuki ❄️ | Shy, sincere, attentive | Blue |

## 💡 Customization

Add more characters in `lib/characters.ts` — each needs a unique personality, color theme, greetings, and SVG colors in `ChibiCharacter.tsx`.

---

Built with ❤️ using Next.js + Framer Motion + Anthropic Claude
