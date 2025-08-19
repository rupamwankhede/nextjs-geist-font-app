import { useState } from 'react';
import api from '../utils/api';

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await api.post('/chat', { message: userMsg.content });
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot card">
      <h3>Travel Chatbot</h3>
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>{m.content}</div>
        ))}
        {loading && <div className="message assistant">Typing...</div>}
      </div>
      <div className="row">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about destinations, tips..." />
        <button className="btn primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}

