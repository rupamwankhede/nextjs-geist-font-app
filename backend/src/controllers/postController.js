import Post from '../models/Post.js';

export async function createPost(req, res) {
  try {
    const { title, content, tags, published } = req.body;
    const post = await Post.create({
      authorId: req.user.id,
      title,
      content,
      tags: tags || [],
      published: Boolean(published),
      publishedAt: published ? new Date() : null,
    });
    res.status(201).json({ post });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create post' });
  }
}

export async function listPosts(req, res) {
  const { q, authorId } = req.query;
  const filter = {};
  if (q) {
    const regex = new RegExp(q, 'i');
    filter.$or = [{ title: regex }, { content: regex }, { tags: regex }];
  }
  if (authorId) filter.authorId = authorId;
  const posts = await Post.find(filter).sort({ createdAt: -1 });
  res.json({ posts });
}

export async function getPost(req, res) {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json({ post });
}

export async function updatePost(req, res) {
  const updates = req.body;
  const post = await Post.findOneAndUpdate({ _id: req.params.id, authorId: req.user.id }, updates, { new: true });
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json({ post });
}

export async function deletePost(req, res) {
  const post = await Post.findOneAndDelete({ _id: req.params.id, authorId: req.user.id });
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
}

