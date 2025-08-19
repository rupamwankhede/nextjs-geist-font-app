import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signup = useAuthStore((s) => s.signup);
  const error = useAuthStore((s) => s.error);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    const ok = await signup(name, email, password);
    if (ok) navigate('/');
  }

  return (
    <div className="auth-container">
      <form className="card" onSubmit={onSubmit}>
        <h2>Create account</h2>
        {error && <p className="error">{error}</p>}
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Traveller" required />
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" required />
        <button disabled={loading} type="submit">{loading ? 'Signing up...' : 'Sign up'}</button>
        <p className="muted">Have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </div>
  );
}

