FROM debian:bullseye

RUN apt-get update && apt-get install -y \
    php7.4-fpm \
    php7.4-mysql \
    php7.4-mysqli \
    wget \
    && rm -rf /var/lib/apt/lists/*

# Download Adminer
RUN mkdir -p /var/www/adminer && \
    wget "https://github.com/vrana/adminer/releases/download/v4.8.1/adminer-4.8.1.php" \
    -O /var/www/adminer/index.php && \
    chown -R www-data:www-data /var/www/adminer

# Configure PHP-FPM to listen on port 9001
RUN sed -i 's/listen = \/run\/php\/php7.4-fpm.sock/listen = 9001/g' /etc/php/7.4/fpm/pool.d/www.conf && \
    mkdir -p /run/php

EXPOSE 9001

CMD ["php-fpm7.4", "-F"]
