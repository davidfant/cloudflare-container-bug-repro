FROM node:20-bookworm-slim

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app
COPY pnpm-lock.yaml ./
COPY package.json ./
COPY tsconfig.json ./

RUN pnpm install

COPY worker-configuration.d.ts .
COPY src/index.ts ./src/

RUN pnpm build

ENV PORT=3000
EXPOSE $PORT

CMD ["node", "dist/index.js"]
