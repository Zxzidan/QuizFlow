#!/usr/bin/env sh
set -eu

cd /var/www/html

DB_PATH="${DB_DATABASE:-/var/www/html/database/database.sqlite}"
DB_DIR="$(dirname "$DB_PATH")"

mkdir -p \
    storage/app/public \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/testing \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    database \
    "$DB_DIR"

if [ ! -f "$DB_PATH" ]; then
    touch "$DB_PATH"
fi

chown -R www-data:www-data storage bootstrap/cache database "$DB_DIR"
chmod -R 775 storage bootstrap/cache database "$DB_DIR"

if [ -z "${APP_KEY:-}" ]; then
    export APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
fi

php artisan migrate --force --no-interaction
php artisan db:seed --force --no-interaction
php artisan config:cache --no-interaction
php artisan route:cache --no-interaction
php artisan view:cache --no-interaction

chown -R www-data:www-data storage bootstrap/cache database "$DB_DIR"
chmod -R 775 storage bootstrap/cache database "$DB_DIR"

exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
