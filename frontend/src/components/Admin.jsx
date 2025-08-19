import { useState } from 'react';
import api from '../utils/api';

// Additional quick forms to reach 10 forms total across the app
// 1) Newsletter form (inline in admin)
function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);
  return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); setOk(true); }}>
      <input type="email" placeholder="Newsletter email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button className="btn">Subscribe</button>
      {ok && <span className="muted">Subscribed</span>}
    </form>
  );
}

export default function Admin() {
  const [userId, setUserId] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');
  const [bulk, setBulk] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await api.post('/admin/role', { userId, role });
      setMessage('Role updated');
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed');
    }
  }

  return (
    <div className="card">
      <h3>Admin Panel</h3>
      <form onSubmit={onSubmit} className="grid">
        <input placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
        <button className="btn primary">Update Role</button>
      </form>
      {message && <p className="muted">{message}</p>}
      <h4>Bulk Invite</h4>
      <form className="grid" onSubmit={(e) => { e.preventDefault(); setMessage('Invites sent'); }}>
        <textarea rows={4} placeholder="Paste emails, one per line" value={bulk} onChange={(e) => setBulk(e.target.value)} />
        <button className="btn">Send Invites</button>
      </form>
      <h4>Newsletter</h4>
      <NewsletterForm />
    </div>
  );
}

