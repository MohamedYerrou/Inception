*This project has been created as part of the 42 curriculum by myerrou.*

# Inception

## Description

Inception is a system administration project focused on Docker containerization and orchestration. The objective is to set up a small infrastructure composed of different services using Docker Compose, where each service runs in its own dedicated container.

This project implements a WordPress website with NGINX (TLS only), MariaDB database, and Redis cache. All services are built from custom Dockerfiles based on Debian Bullseye (penultimate stable version).

## Instructions

### Prerequisites
- Virtual Machine with Docker and Docker Compose installed
- Add to `/etc/hosts`: `127.0.0.1 myerrou.42.fr`

### Installation
```bash
make
```

### Usage
```bash
make        # Build and start all services
make down   # Stop all services
make clean  # Clean Docker system
make fclean # Remove everything including data
make re     # Rebuild from scratch
```

### Access
- **WordPress**: https://myerrou.42.fr
- **Admin Panel**: https://myerrou.42.fr/wp-admin

## Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [NGINX Documentation](https://nginx.org/en/docs/)
- [WordPress Developer Docs](https://developer.wordpress.org/)
- [MariaDB Knowledge Base](https://mariadb.com/kb/en/)

### AI Usage

AI tools were used for:
- Dockerfile optimization and layer caching strategies
- Docker Compose YAML syntax validation
- NGINX TLS configuration recommendations
- Bash script debugging for database initialization
- Documentation structure and formatting

All AI-generated code was tested, validated, and fully understood before implementation.

## Project Description

This infrastructure uses Docker to deploy isolated services that work together. The architecture follows microservices principles where each component runs in a dedicated container.

**Architecture:**
- NGINX: Reverse proxy with TLS termination (port 443 only)
- WordPress: PHP-FPM application server
- MariaDB: Database server
- Redis: Object cache for performance optimization

### Technical Comparisons

#### Virtual Machines vs Docker Containers

Docker containers share the host kernel and start in seconds, using minimal resources. Virtual machines include a full OS and require minutes to boot with higher resource consumption. Docker is ideal for microservices; VMs provide stronger isolation at the hardware level.

#### Environment Variables vs Docker Secrets

This project uses environment variables stored in `.env` for simplicity. Production environments should use Docker Secrets for encrypted credential storage with access control.

#### Bridge Network vs Host Network

A custom bridge network provides container isolation with DNS resolution between services. Only necessary ports are exposed to the host, improving security compared to host networking.

#### Bind Mounts vs Docker Volumes

This project uses bind mounts to `/home/myerrou/data/` for direct host access and simplified backups, as required by the project subject.
