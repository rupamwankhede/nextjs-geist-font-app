import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function PostEditor() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/posts', { title, content, tags: tags.split(',').map(t => t.trim()).filter(Boolean), published });
      navigate(`/blog/${data.post._id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to save post');
    }
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>Write a Post</h2>
      {error && <p className="error">{error}</p>}
      <label>Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      <label>Content</label>
      <textarea rows={10} value={content} onChange={(e) => setContent(e.target.value)} required />
      <label>Tags (comma separated)</label>
      <input value={tags} onChange={(e) => setTags(e.target.value)} />
      <label className="row"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Publish</label>
      <div className="row">
        <button className="btn" type="button" onClick={() => navigate(-1)}>Cancel</button>
        <button className="btn primary" type="submit">Save</button>
      </div>
    </form>
  );
}

