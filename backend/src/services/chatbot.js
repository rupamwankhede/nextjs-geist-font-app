import axios from 'axios';
import { env } from '../config/env.js';

export async function getChatbotReply(prompt) {
  if (!env.openaiApiKey) {
    return {
      reply: "AI is not configured. Please set OPENAI_API_KEY to enable chatbot.",
    };
  }
  try {
    // Minimal call to OpenAI responses API if key is present
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful travel assistant.' },
          { role: 'user', content: prompt },
        ],
        max_tokens: 200,
        temperature: 0.6,
      },
      { headers: { Authorization: `Bearer ${env.openaiApiKey}` } }
    );
    const reply = response.data.choices?.[0]?.message?.content?.trim() || 'No answer.';
    return { reply };
  } catch (_err) {
    return { reply: 'Chat service currently unavailable.' };
  }
}

