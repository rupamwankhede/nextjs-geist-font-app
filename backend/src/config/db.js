import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  const mongoUri = env.mongoUri;
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    autoIndex: true,
  });
}

