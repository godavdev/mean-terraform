FROM node:22-alpine AS build

RUN npm install -g bun

WORKDIR /app

COPY package.json ./
RUN mkdir -p packages/contracts apps/angular
COPY packages/contracts/package.json packages/contracts/
COPY apps/angular/package.json apps/angular/

RUN bun install

COPY packages/contracts/ packages/contracts/
COPY apps/angular/ apps/angular/

WORKDIR /app/apps/angular
RUN bun run build

FROM nginx:alpine

COPY apps/angular/nginx.conf /etc/nginx/nginx.conf

COPY --from=build /app/apps/angular/dist/angular/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
