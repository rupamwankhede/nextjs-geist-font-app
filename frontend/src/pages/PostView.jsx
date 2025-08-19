import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const { data } = await api.get(`/posts/${id}`);
        setPost(data.post);
      } catch (err) {
        setError(err?.response?.data?.message || 'Not found');
      }
    }
    load();
  }, [id]);

  if (error) return <div className="card">{error}</div>;
  if (!post) return <div className="card">Loading...</div>;

  return (
    <article className="card">
      <h1>{post.title}</h1>
      <p className="muted">{new Date(post.createdAt).toLocaleString()}</p>
      <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>{post.content}</div>
    </article>
  );
}

