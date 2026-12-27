# Продакшен-образ бекенда: без nodemon і без bind mount
FROM node:22-alpine

WORKDIR /app

COPY package.json .

RUN npm install --omit=dev

COPY . .

EXPOSE 80

ENV MONGODB_USERNAME=root
ENV MONGODB_PASSWORD=secret
ENV MONGODB_HOST=mongodb

CMD ["node", "app.js"]
