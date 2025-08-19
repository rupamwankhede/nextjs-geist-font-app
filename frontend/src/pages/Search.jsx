import { useState } from 'react';
import api from '../utils/api';

export default function Search() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);

  async function onSearch(e) {
    e.preventDefault();
    const { data } = await api.get('/posts', { params: { q } });
    setResults(data.posts);
  }

  return (
    <div className="page">
      <form className="row" onSubmit={onSearch}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search blog..." />
        <button className="btn">Search</button>
      </form>
      <div className="grid">
        {results.map((r) => (
          <div key={r._id} className="card">
            <h3>{r.title}</h3>
            <p className="muted">{new Date(r.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

