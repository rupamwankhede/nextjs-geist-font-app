import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [q, setQ] = useState('');

  async function load() {
    const { data } = await api.get('/posts', { params: { q } });
    setPosts(data.posts);
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="page">
      <div className="row">
        <input placeholder="Search posts" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" onClick={load}>Search</button>
        <Link className="btn primary" to="/editor">New Post</Link>
        <Link className="btn" to="/search">Advanced Search</Link>
      </div>
      <div className="grid">
        {posts.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.title}</h3>
            <p className="muted">{new Date(p.createdAt).toLocaleString()}</p>
            <Link className="btn" to={`/blog/${p._id}`}>Open</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

