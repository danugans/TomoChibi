import { NextRequest, NextResponse } from 'next/server';
import { CHARACTERS } from '@/lib/characters';
import { detectEmotion } from '@/lib/emotions';

// OpenRouter free models — using the auto free-router as primary,
// with explicit free models as backups in case the router model
// itself doesn't support the request shape.
const MODEL_FALLBACK_CHAIN = [
  'openrouter/free',                 // auto-picks any available free model
  'meta-llama/llama-3.3-70b-instruct:free',
  'mistralai/mistral-7b-instruct:free',
  'google/gemma-2-9b-it:free',
];

async function callOpenRouter(
  model: string,
  systemPrompt: string,
  messages: { role: string; content: string }[]
) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      // Optional but recommended by OpenRouter for free-tier visibility:
      'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      'X-Title': 'Chibi Companion AI',
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      max_tokens: 300,
      temperature: 0.9,
    }),
  });
  return res;
}

export async function POST(req: NextRequest) {
  try {
    const { messages, characterId, userProfile } = await req.json();

    const character = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];
    const userEmotion = detectEmotion(messages[messages.length - 1]?.content || '');

    const systemPrompt = `${character.personality}

Your name is ${character.name} and you are a ${character.title}.
You are talking with ${userProfile?.nickname || 'your friend'}.
${userProfile?.favoriteTopics?.length > 0 ? `Their favorite topics include: ${userProfile.favoriteTopics.join(', ')}.` : ''}

IMPORTANT GUIDELINES:
- Keep responses warm, engaging, and in character (2-4 sentences usually)
- React to the user's emotional state: they seem to be feeling ${userEmotion} right now
- Use your unique personality and voice style: ${character.voiceStyle}
- Occasionally use light expressions that fit your character
- Never break character or mention you are an AI in casual conversation
- Be genuinely curious and caring about the user
- Reference things they've mentioned before when relevant
- Use emoji sparingly but expressively (1-3 per message max)`;

    const formattedMessages = (messages as { role: string; content: string }[])
      .filter(m => m.content?.trim())
      .map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      }));

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: 'missing_key', content: "Oops, my brain isn't connected yet! Please set OPENROUTER_API_KEY. 🌸" },
        { status: 500 }
      );
    }

    let lastError = '';
    let lastStatus = 0;

    for (const model of MODEL_FALLBACK_CHAIN) {
      try {
        const response = await callOpenRouter(model, systemPrompt, formattedMessages);

        if (response.ok) {
          const data = await response.json();
          const content =
            data.choices?.[0]?.message?.content?.trim() ||
            "Hmm... I'm not sure what to say! 🌸";

          const assistantEmotion = detectEmotion(content);

          return NextResponse.json({
            content,
            emotion: assistantEmotion,
            userEmotion,
            modelUsed: data.model || model,
          });
        }

        lastStatus = response.status;
        lastError = await response.text();
        console.error(`Model ${model} failed (${response.status}):`, lastError);

        // 400 = bad request shape, switching model won't help, stop early
        if (response.status === 400) break;
      } catch (err) {
        console.error(`Model ${model} threw:`, err);
        lastError = String(err);
      }
    }

    const isQuota = lastStatus === 429;
    return NextResponse.json(
      {
        error: isQuota ? 'rate_limited' : 'api_error',
        content: isQuota
          ? "I'm a little overwhelmed right now, give me a few seconds and try again! 😅💕"
          : "Something went wrong on my end... Please try again in a moment! 🌸",
        details: lastError,
      },
      { status: lastStatus || 500 }
    );
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'server_error', content: "I'm sorry, something went wrong! 😅 Please try again~" },
      { status: 500 }
    );
  }
}