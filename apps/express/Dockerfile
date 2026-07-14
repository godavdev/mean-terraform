FROM oven/bun:latest AS base

WORKDIR /app

COPY package.json bun.lock ./

COPY packages/contracts/package.json packages/contracts/
COPY apps/express/package.json apps/express/

RUN bun install --frozen-lockfile

COPY packages/contracts/ packages/contracts/
COPY apps/express/ apps/express/

WORKDIR /app/apps/express
RUN bunx prisma generate

EXPOSE 3000

CMD ["bun", "run", "./index.ts"]
