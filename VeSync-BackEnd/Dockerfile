FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

# --- Development Stage ---
FROM base AS dev
RUN npm install
COPY . .
EXPOSE 7777
CMD ["npx", "nodemon", "server.js"]

# --- Production Stage ---
FROM base AS prod
RUN npm ci --omit=dev
COPY . .
EXPOSE 7777
CMD ["node", "server.js"]
