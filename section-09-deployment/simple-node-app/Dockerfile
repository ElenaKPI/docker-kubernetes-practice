FROM node:22-alpine

WORKDIR /app

COPY package.json .

RUN npm install

# У продакшені немає bind mount: увесь код — усередині образу
COPY . .

EXPOSE 80

CMD ["node", "app.js"]
