# Stage 1: Build frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY repo/frontend/package*.json ./
RUN npm ci

COPY repo/frontend/ ./
RUN npm run build

# Stage 2: Build backend & run
FROM node:20-alpine
WORKDIR /app

# Copy backend files
COPY repo/backend/package*.json ./
RUN npm ci

COPY repo/backend/ ./
RUN npx prisma generate
RUN npm run build

# Copy frontend static build to backend public folder
COPY --from=frontend-builder /app/frontend/dist ./public

EXPOSE 3000

# Using npx prisma db seed instead of npm run seed
CMD ["sh", "-c", "npx prisma db push && npx prisma db seed && npm start"]
