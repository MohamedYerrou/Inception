# Developer Documentation

*Technical reference for developers working on Inception*

---

## Quick Setup

### Install Docker
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
newgrp docker
```

### Configure Environment
```bash
# Add domain to hosts
echo "127.0.0.1 myerrou.42.fr" | sudo tee -a /etc/hosts

# Create .env file
cd ~/inception/srcs
cp .env.example .env  # Edit with your passwords
chmod 600 .env

# Create data directories
mkdir -p /home/$USER/data/{wordpress,mariadb}
```

---

## Build & Launch

### Using Makefile
```bash
make        # Build and start
make down   # Stop
make clean  # Remove containers
make fclean # Remove everything + data
make re     # Rebuild from scratch
```

### Using Docker Compose
```bash
docker compose -f srcs/docker-compose.yml up -d --build     # Build and start
docker compose -f srcs/docker-compose.yml down              # Stop
docker compose -f srcs/docker-compose.yml build nginx       # Rebuild one service
docker compose -f srcs/docker-compose.yml build --no-cache  # Force rebuild
docker compose -f srcs/docker-compose.yml restart nginx     # Restart service
```

### Startup Order
```
mariadb, redis → wordpress → nginx, adminer, ftp → website, portainer
```

---

## Container Management

### Essential Commands
```bash
docker ps                           # List running
docker ps -a                        # List all
docker logs nginx                   # View logs
docker logs -f nginx                # Follow logs
docker exec -it nginx bash          # Enter shell
docker exec nginx nginx -t          # Run command
docker stats                        # Resource usage
docker inspect nginx                # Full details
```

### Volume Management
```bash
docker volume ls                    # List volumes
docker volume inspect srcs_wordpress_data
ls -la /home/myerrou/data/wordpress  # Direct access (bind mount)
tar -czf backup.tar.gz /home/myerrou/data/  # Backup
```

### Network
```bash
docker network ls                   # List networks
docker network inspect inception    # View details
docker exec wordpress mysqladmin ping -h mariadb --silent && echo "✓ DB reachable"  # Test connectivity
```

---

## Data Persistence

### Storage Locations

| Service | Host | Container | Content |
|---------|------|-----------|---------|
| WordPress | `/home/myerrou/data/wordpress/` | `/var/www/html/` | Files |
| MariaDB | `/home/myerrou/data/mariadb/` | `/var/lib/mysql/` | Database |

**Shared Access:** WordPress volume mounted in `nginx`, `wordpress`, and `ftp` containers.

### Testing Persistence
```bash
# Create file
docker exec wordpress touch /var/www/html/test.txt

# Remove container
docker rm -f wordpress

# Recreate
docker compose -f srcs/docker-compose.yml up -d wordpress

# File still exists
docker exec wordpress ls /var/www/html/test.txt
```

---

## Development Workflow

### Modify Dockerfile
```bash
nano srcs/requirements/nginx/Dockerfile
docker compose -f srcs/docker-compose.yml build --no-cache nginx
docker compose -f srcs/docker-compose.yml up -d --force-recreate nginx
docker logs nginx
```

### Modify Configuration
```bash
# Edit config
nano srcs/requirements/nginx/conf/nginx.conf

# Rebuild
docker compose -f srcs/docker-compose.yml build nginx
docker compose -f srcs/docker-compose.yml up -d --force-recreate nginx

# Or reload without rebuild
docker exec nginx nginx -s reload
```

### Debugging
```bash
docker logs nginx --tail 100 --follow   # View logs
docker exec -it nginx bash               # Enter container
docker top nginx                         # List processes (from host)
docker exec nginx env                    # View environment
docker stats                             # Resource usage
```

---

## Architecture

### Request Flow
```
Browser → NGINX:443 (TLS) → WordPress:9000 (FastCGI) → MariaDB:3306
                                   ↓
                              Redis:6379 (cache)
```

### Network
- **Bridge Network**: `inception` (custom DNS, isolated)
- **Published Ports**: Only 443 exposed to host
- **Internal Ports**: 3306, 9000, 6379 only accessible between containers

### DNS Resolution
```bash
# Test DNS and connectivity (using available tools)
docker exec wordpress mysqladmin ping -h mariadb --silent && echo "✓ DNS resolves mariadb"
docker exec wordpress php -r "\$redis=new Redis();echo \$redis->connect('redis',6379)?'✓ DNS resolves redis\\n':'✗';"
# Containers use Docker's internal DNS (service names → IPs)
```

---

## Troubleshooting

### Common Issues

**Port in use:**
```bash
sudo lsof -i :443              # Find process
sudo systemctl stop apache2    # Stop conflicting service
```

**Container exits immediately:**
```bash
docker ps -a                   # Check status
docker logs <container>        # View error
```

**Network issues:**
```bash
docker network inspect inception
docker exec wordpress mysqladmin ping -h mariadb --silent  # Test DB connection
docker exec redis redis-cli ping  # Test Redis
```

**Permission denied:**
```bash
sudo chown -R $USER:$USER /home/myerrou/data/
```

**No disk space:**
```bash
docker system prune -a --volumes -f
df -h
```

### Debug Commands
```bash
docker top nginx                        # List processes (from host)
docker exec mariadb ps aux              # List processes (only mariadb has ps)
docker exec nginx nginx -t              # Test NGINX config
docker exec wordpress php-fpm7.4 -t     # Test PHP config
docker stats                            # Resource usage
docker diff wordpress                   # Filesystem changes
```

---

## Quick Reference

```bash
# Restart service
docker compose -f srcs/docker-compose.yml restart nginx

# View config with substitutions
docker compose -f srcs/docker-compose.yml config

# Copy files
docker cp nginx:/etc/nginx/nginx.conf ./backup.conf
docker cp ./file.txt nginx:/tmp/

# Export/Import image
docker save nginx | gzip > nginx.tar.gz
gunzip -c nginx.tar.gz | docker load

# Clean everything
docker system prune -a --volumes -f
```

---

## Project Structure
```
inception/
├── Makefile
├── README.md
├── srcs/
│   ├── .env
│   ├── docker-compose.yml
│   └── requirements/
│       ├── nginx/{Dockerfile,conf/,tools/}
│       ├── wordpress/{Dockerfile,tools/}
│       ├── mariadb/{Dockerfile,tools/}
│       └── bonus/{redis,adminer,ftp,website,portainer}/
└── data/
    ├── wordpress/
    └── mariadb/
```
