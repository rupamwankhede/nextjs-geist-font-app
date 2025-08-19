import User from '../models/User.js';

export async function getProfile(req, res) {
  const user = await User.findById(req.user.id).select('-passwordHash');
  res.json({ user });
}

export async function updateProfile(req, res) {
  const { name, bio, preferences } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name, bio, preferences },
    { new: true }
  ).select('-passwordHash');
  res.json({ user });
}

export async function listUsers(_req, res) {
  const users = await User.find().select('name email role createdAt');
  res.json({ users });
}

