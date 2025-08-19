import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function History() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api.get('/posts').then(({ data }) => setPosts(data.posts)).catch(() => setPosts([]));
  }, []);

  return (
    <div className="card">
      <h3>Recent Posts</h3>
      <ul>
        {posts.map((p) => (
          <li key={p._id}>{p.title}</li>
        ))}
      </ul>
      <form className="row" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Filter by tag" />
        <button className="btn">Filter</button>
      </form>
    </div>
  );
}

