import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Itineraries() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function load() {
    // Placeholder: using posts as mock until itinerary API created
    const { data } = await api.get('/posts');
    setItems(data.posts);
  }

  useEffect(() => { load(); }, []);

  function createMock(e) {
    e.preventDefault();
    setItems((arr) => [{ _id: crypto.randomUUID(), title, description, createdAt: new Date().toISOString() }, ...arr]);
    setTitle('');
    setDescription('');
  }

  return (
    <div className="page">
      <form className="card" onSubmit={createMock}>
        <h3>Create Itinerary (demo)</h3>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        <button className="btn primary">Add</button>
      </form>
      <div className="grid">
        {items.map((it) => (
          <div key={it._id} className="card">
            <h3>{it.title}</h3>
            <p className="muted">{new Date(it.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

