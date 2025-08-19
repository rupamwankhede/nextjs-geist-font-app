import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';

function createToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role, name: user.name },
    env.jwtSecret,
    { expiresIn: '7d' }
  );
}

export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already in use' });
    const passwordHash = await User.hashPassword(password);
    const user = await User.create({ name, email, passwordHash });
    const token = createToken(user);
    res
      .cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: env.nodeEnv === 'production', maxAge: 7*24*60*60*1000 })
      .status(201)
      .json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed' });
  }
}

export async function signin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await user.verifyPassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = createToken(user);
    res
      .cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: env.nodeEnv === 'production', maxAge: 7*24*60*60*1000 })
      .json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Signin failed' });
  }
}

export async function me(req, res) {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user' });
  }
}

export function signout(_req, res) {
  res.clearCookie('token').json({ ok: true });
}

