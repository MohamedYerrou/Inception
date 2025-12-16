# User Documentation

## Quick Start
```bash
make              # Start all services (wait 30s)
make down         # Stop (data preserved)
docker ps         # Verify 8 containers running
```

## Access

| Service | URL | Credentials |
|---------|-----|-------------|
| WordPress | https://myerrou.42.fr | From `.env` |
| Admin | https://myerrou.42.fr/wp-admin | WP_ADMIN_USER / WP_ADMIN_PASSWORD |
| Adminer | https://myerrou.42.fr/adminer | MYSQL_USER / MYSQL_PASSWORD |
| FTP | `ftp myerrou.42.fr` (terminal) | FTP_USER / FTP_PASSWORD |
| Static | http://myerrou.42.fr:8080 | - |
| Portainer | https://myerrou.42.fr:9443 | Create on first visit |

**SSL Warning:** Click "Advanced" → "Proceed"

## Commands
```bash
make logs                     # View all logs
docker logs nginx             # Specific service
docker ps                     # List containers
docker stats                  # Resource usage
./check_compliance.sh         # Test mandatory (16/16)
./check_bonus.sh              # Test bonus (11/11)
tar -czf backup.tar.gz ~/data # Backup
make fclean && make           # Reset (⚠️ deletes data)
```

## Credentials
View: `cat srcs/.env` (Never commit to Git)

## Troubleshooting

**Can't connect:** `make down && make`  
**DB error:** Wait 30s (MariaDB initializing)  
**SSL warning:** Normal (self-signed cert) - click "Advanced" → "Proceed"  
**Permission denied:** `sudo chown -R $USER:$USER ~/data/`  
**Port 443 in use:** `sudo lsof -i :443` then stop conflicting service  

## Backup/Restore
```bash
tar -czf backup-$(date +%Y%m%d).tar.gz ~/data     # Backup
docker exec mariadb mysqldump -u root -p wordpress > db.sql  # Export DB
```
