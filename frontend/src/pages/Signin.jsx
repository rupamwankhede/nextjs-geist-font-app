import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export default function Signin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signin = useAuthStore((s) => s.signin);
  const error = useAuthStore((s) => s.error);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    const ok = await signin(email, password);
    if (ok) navigate('/');
  }

  return (
    <div className="auth-container">
      <form className="card" onSubmit={onSubmit}>
        <h2>Sign in</h2>
        {error && <p className="error">{error}</p>}
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" required />
        <button disabled={loading} type="submit">{loading ? 'Signing in...' : 'Sign in'}</button>
        <button type="button" className="btn" onClick={() => { setEmail('demo@demo.com'); setPassword('demo1234'); }}>Use demo</button>
        <p className="muted">No account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  );
}

