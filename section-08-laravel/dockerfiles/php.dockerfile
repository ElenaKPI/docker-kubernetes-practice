# Варіант на основі Debian: інструменти для збирання розширень PHP
# вже є в образі, тож нічого додатково завантажувати не потрібно
FROM php:8.4-fpm

WORKDIR /var/www/html

COPY src .

RUN docker-php-ext-install pdo pdo_mysql

# php-fpm працює від імені www-data — йому потрібен доступ на запис
RUN chown -R www-data:www-data /var/www/html
