FROM node:18-alpine3.19

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --only=production

COPY . . 

RUN pnpm run build

EXPOSE 3000

CMD ["pnpm", "run", "start"]