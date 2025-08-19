import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import { connectDatabase } from './config/db.js';
import routes from './routes/index.js';
import { env } from './config/env.js';

const app = express();

app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

app.use('/api', routes);

app.use((err, _req, res, _next) => {
  res.status(500).json({ message: err?.message || 'Server error' });
});

const start = async () => {
  await connectDatabase();
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://0.0.0.0:${env.port}`);
  });
};

start();

