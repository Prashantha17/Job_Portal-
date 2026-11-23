#!/usr/bin/env bash
# =============================================================================
# TalentFlow 360 - Automated Domain Linking & Free Let's Encrypt SSL Setup
# Usage: sudo ./setup-ssl.sh yourdomain.com your-email@gmail.com
# =============================================================================

set -e

# Color definitions
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}====================================================================${NC}"
echo -e "${CYAN}🔒 TALENTFLOW 360 - AUTOMATED SSL (HTTPS) CONFIGURATOR             ${NC}"
echo -e "${CYAN}====================================================================${NC}"

if [ "$EUID" -ne 0 ]; then
  echo -e "${RED}[ERROR] Please run this script as root or with sudo:${NC}"
  echo "  sudo ./setup-ssl.sh yourdomain.com your-email@gmail.com"
  exit 1
fi

DOMAIN=$1
EMAIL=$2

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
  echo -e "${YELLOW}Usage:${NC}"
  echo "  sudo ./setup-ssl.sh <your-domain.com> <your-email@gmail.com>"
  echo -e "Example:\n  sudo ./setup-ssl.sh talentflow360.com admin@talentflow360.com"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# 1. Verify Certbot is installed
echo -e "\n${BLUE}[1/5] Verifying Certbot installation...${NC}"
if ! command -v certbot &> /dev/null; then
  echo "Installing certbot..."
  if command -v apt-get &> /dev/null; then
    apt-get update -y
    apt-get install -y certbot
  elif command -v dnf &> /dev/null; then
    dnf install -y certbot
  fi
  echo -e "${GREEN}✓ Certbot installed.${NC}"
else
  echo -e "${GREEN}✓ Certbot is already installed.${NC}"
fi

# 2. Temporarily stop container on port 80 for standalone ACME challenge
echo -e "\n${BLUE}[2/5] Temporarily stopping container on port 80 for certificate issuance...${NC}"
docker compose stop talentflow-frontend 2>/dev/null || true

# 3. Request Let's Encrypt Certificate
echo -e "\n${BLUE}[3/5] Requesting SSL certificate from Let's Encrypt for ${DOMAIN}...${NC}"
certbot certonly --standalone \
  -d "$DOMAIN" \
  -d "www.$DOMAIN" \
  --agree-tos \
  --email "$EMAIL" \
  --non-interactive \
  --keep-until-expiring

echo -e "${GREEN}✓ SSL Certificate successfully issued!${NC}"

# 4. Generate SSL Nginx Configuration
echo -e "\n${BLUE}[4/5] Configuring Nginx with SSL & HTTPS Redirection...${NC}"
export DOMAIN_NAME="$DOMAIN"
envsubst '${DOMAIN_NAME}' < talentflow-frontend/nginx-ssl.conf.template > talentflow-frontend/nginx.conf

# Update docker-compose to mount SSL certs and bind port 443
if ! grep -q "443:443" docker-compose.yml; then
  sed -i '/"${PORT:-80}:80"/a \      - "443:443"' docker-compose.yml
fi

if ! grep -q "/etc/letsencrypt:/etc/letsencrypt:ro" docker-compose.yml; then
  sed -i '/container_name: talentflow-frontend/a \    volumes:\n      - /etc/letsencrypt:/etc/letsencrypt:ro' docker-compose.yml
fi

# 5. Restart Containers with SSL Enabled
echo -e "\n${BLUE}[5/5] Re-launching application with HTTPS...${NC}"
docker compose build talentflow-frontend
docker compose up -d

# 6. Configure automatic renewal cron job
CRON_JOB="0 3 * * * certbot renew --quiet --deploy-hook 'docker compose -f $SCRIPT_DIR/docker-compose.yml restart talentflow-frontend'"
(crontab -l 2>/dev/null | grep -Fv "certbot renew" ; echo "$CRON_JOB") | crontab -

echo -e "\n${GREEN}====================================================================${NC}"
echo -e "${GREEN}🎉 HTTPS / SSL IS ACTIVATED SUCCESSFULLY!                           ${NC}"
echo -e "${GREEN}====================================================================${NC}"
echo -e "  🌐 Secure Web App : ${CYAN}https://${DOMAIN}/${NC}"
echo -e "  🔒 Padlock Status : Valid Let's Encrypt SSL active"
echo -e "  🔄 Auto-Renewal   : Configured via daily cron"
echo -e "${GREEN}====================================================================${NC}"
