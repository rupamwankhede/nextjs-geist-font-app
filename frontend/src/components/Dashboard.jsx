import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => setData(data)).catch(() => setData({ stats: { usersCount: 0, postsCount: 0 }, latestUsers: [], latestPosts: [] }));
  }, []);

  if (!data) return <div className="card">Loading dashboard...</div>;

  return (
    <div className="grid">
      <div className="card"><h3>Users</h3><p>{data.stats.usersCount}</p></div>
      <div className="card"><h3>Posts</h3><p>{data.stats.postsCount}</p></div>
      <div className="card"><h3>Latest Users</h3><ul>{data.latestUsers.map(u => <li key={u._id}>{u.name}</li>)}</ul></div>
      <div className="card"><h3>Latest Posts</h3><ul>{data.latestPosts.map(p => <li key={p._id}>{p.title}</li>)}</ul></div>
      <div className="card">
        <h3>Quick Actions</h3>
        <div className="row">
          <button className="btn">New Post</button>
          <button className="btn">Import</button>
          <button className="btn">Export</button>
        </div>
      </div>
    </div>
  );
}

