FROM node:22-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

# аргумент часу збирання: docker build --build-arg DEFAULT_PORT=8000 .
ARG DEFAULT_PORT=80

# змінна оточення часу виконання: docker run --env PORT=8000 ...
ENV PORT=$DEFAULT_PORT

EXPOSE $PORT

# анонімний том: дані в /app/temp не потрапляють у шар контейнера
VOLUME [ "/app/temp" ]

CMD [ "npm", "start" ]
