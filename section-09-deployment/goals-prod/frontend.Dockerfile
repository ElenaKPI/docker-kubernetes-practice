# ---------- Етап 1: збирання (build) ----------
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

# адреса бекенда «вшивається» у зібраний JavaScript
ARG VITE_BACKEND_URL=http://localhost
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm run build

# ---------- Етап 2: роздача готових файлів ----------
FROM nginx:stable-alpine

# з першого етапу забираємо лише результат збирання
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
