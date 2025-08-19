FROM node:22-alpine AS base

# Install pnpm for faster installs (optional)
RUN corepack enable && corepack prepare pnpm@9.12.3 --activate

WORKDIR /app

# --- Build frontend ---
FROM base AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile || pnpm install
COPY frontend .
RUN pnpm build

# --- Backend image ---
FROM base AS backend
WORKDIR /app/backend
COPY backend/package.json backend/pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile || pnpm install
COPY backend .

# --- Final image ---
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

# Copy backend
COPY --from=backend /app/backend /app/backend

# Serve built frontend via Express static or separate (copy to /app/frontend-dist)
COPY --from=frontend /app/frontend/dist /app/frontend-dist

# Simple server to serve both: backend serves API and static client
WORKDIR /app/backend

# Add a small server hook to expose static assets
RUN echo "\nimport express from 'express';\nimport path from 'path';\nimport { fileURLToPath } from 'url';\nconst __filename = fileURLToPath(import.meta.url);\nconst __dirname = path.dirname(__filename);\nconst clientDir = path.resolve(__dirname, '../frontend-dist');\nexport function attachClient(app){ app.use(express.static(clientDir)); app.get('*', (req,res)=>{ if(!req.path.startsWith('/api')) res.sendFile(path.join(clientDir,'index.html')); }); }\n" > src/serveClient.js

RUN sed -i "1s;^;import { attachClient } from './serveClient.js';\n;" src/server.js && \
    sed -i "s/app.use('/api', routes);/attachClient(app);\napp.use('\/api', routes);/" src/server.js

EXPOSE 5000
CMD ["node", "src/server.js"]

