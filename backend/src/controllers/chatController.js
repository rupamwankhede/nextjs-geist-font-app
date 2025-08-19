import { getChatbotReply } from '../services/chatbot.js';

export async function chat(req, res) {
  const { message } = req.body;
  if (!message) return res.status(400).json({ message: 'Message required' });
  const { reply } = await getChatbotReply(message);
  res.json({ reply });
}

