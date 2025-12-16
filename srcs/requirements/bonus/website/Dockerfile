FROM debian:bullseye

RUN apt-get update && apt-get install -y \
    nginx \
    && rm -rf /var/lib/apt/lists/*

# Copy website content
COPY content/ /var/www/website/

# Create nginx configuration
RUN echo 'server { \n\
    listen 8080; \n\
    listen [::]:8080; \n\
    root /var/www/website; \n\
    index index.html; \n\
    server_name _; \n\
    location / { \n\
        try_files $uri $uri/ =404; \n\
    } \n\
}' > /etc/nginx/sites-available/default

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
