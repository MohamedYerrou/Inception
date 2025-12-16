FROM debian:bullseye

RUN apt-get update && apt-get install -y \
    wget \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Download latest Portainer Community Edition (2.21.4 - Dec 2024)
RUN mkdir -p /opt/portainer && \
    cd /opt/portainer && \
    wget https://github.com/portainer/portainer/releases/download/2.21.4/portainer-2.21.4-linux-amd64.tar.gz && \
    tar xvf portainer-2.21.4-linux-amd64.tar.gz && \
    rm portainer-2.21.4-linux-amd64.tar.gz

WORKDIR /opt/portainer/portainer

EXPOSE 9443

CMD ["./portainer", "--bind=:9443", "--tunnel-port=8000"]
