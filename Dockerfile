FROM node:22.16.0-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build

COPY sequelize.config.js ./
COPY migrations ./migrations

USER node
CMD ["node", "dist/main.js"]
