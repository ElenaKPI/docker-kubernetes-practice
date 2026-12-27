FROM node:22-alpine

WORKDIR /app

# Спочатку лише package.json: шар із залежностями кешується
# і не перебудовується, коли змінюється тільки код застосунку
COPY package.json /app

RUN npm install

COPY . /app

EXPOSE 80

CMD ["node", "server.js"]
