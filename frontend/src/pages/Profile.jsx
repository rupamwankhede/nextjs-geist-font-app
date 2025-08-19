import { useEffect, useState } from 'react';
import useAuthStore from '../store/useAuthStore';
import api from '../utils/api';

export default function Profile() {
  const user = useAuthStore((s) => s.user);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setName(user?.name || '');
    setBio(user?.bio || '');
  }, [user]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await api.put('/users/me', { name, bio });
      setMessage('Updated');
      useAuthStore.setState({ user: data.user });
    } catch (_err) {
      setMessage('Failed');
    }
  }

  if (!user) return <div className="card">Please sign in</div>;

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>Profile</h2>
      {message && <p className="muted">{message}</p>}
      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <label>Bio</label>
      <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} />
      <button className="btn primary">Save</button>
    </form>
  );
}

