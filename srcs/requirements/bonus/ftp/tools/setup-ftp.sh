#!/bin/bash

# Create FTP user if it doesn't exist
if ! id -u ${FTP_USER} > /dev/null 2>&1; then
    useradd -m -d /var/www/html ${FTP_USER}
    echo "${FTP_USER}:${FTP_PASSWORD}" | chpasswd
fi

# Ensure ownership
chown -R ${FTP_USER}:${FTP_USER} /var/www/html

# Start vsftpd in foreground
exec /usr/sbin/vsftpd /etc/vsftpd.conf
