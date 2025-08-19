import User from '../models/User.js';
import Post from '../models/Post.js';

export async function dashboard(_req, res) {
  const [usersCount, postsCount, latestUsers, latestPosts] = await Promise.all([
    User.countDocuments(),
    Post.countDocuments(),
    User.find().sort({ createdAt: -1 }).limit(5).select('name email createdAt'),
    Post.find().sort({ createdAt: -1 }).limit(5).select('title createdAt'),
  ]);
  res.json({ stats: { usersCount, postsCount }, latestUsers, latestPosts });
}

export async function setRole(req, res) {
  const { userId, role } = req.body;
  if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
  const user = await User.findByIdAndUpdate(userId, { role }, { new: true }).select('name email role');
  res.json({ user });
}

