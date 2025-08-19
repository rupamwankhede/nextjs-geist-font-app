import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) return <div className="card">Thanks! We'll get back to you soon.</div>;

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>Contact</h2>
      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} required />
      <label>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
      <label>Message</label>
      <textarea rows={6} value={message} onChange={(e) => setMessage(e.target.value)} required />
      <button className="btn primary">Send</button>
    </form>
  );
}

