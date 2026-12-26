#!/usr/bin/env bash
# Puts the Rama game on this server. Safe to run again for updates.
# The server's own name gets the certificate; game.theinnertamil.com reaches the same site through Cloudflare.
set -euo pipefail
HOST=srv1371027.hstgr.cloud
NAMES="$HOST game.theinnertamil.com"
REPO=tneelakandan/ramar-game
DIR=/var/www/ramar-game
CONF=/etc/nginx/sites-available/ramar-game
[ "$(id -u)" = 0 ] || { echo "Run as root (sudo)."; exit 1; }
busy=$(ss -ltnpH '( sport = :80 or sport = :443 )' | grep -v nginx || true)
if [ -n "$busy" ]; then
  echo "STOPPED, nothing was changed. Another program already uses the web ports:"; echo "$busy"
  echo "Send this message to Claude."; exit 2
fi
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q nginx certbot python3-certbot-nginx curl ca-certificates tar
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
curl -fsSL "https://codeload.github.com/$REPO/tar.gz/refs/heads/main" | tar xz -C "$T" --strip-components=1
[ -s "$T/public/index.html" ] && [ -s "$T/public/rama/game.js" ] || { echo "Download incomplete."; exit 3; }
mkdir -p "$DIR"; cp -r "$T/public/." "$DIR/"; chmod -R a+rX "$DIR"
if [ ! -f "$CONF" ]; then
cat > "$CONF" <<N
server {
  listen 80;
  listen [::]:80;
  server_name $NAMES;
  root $DIR;
  index index.html;
  gzip on;
  gzip_types text/css text/javascript application/javascript image/svg+xml;
  add_header Cache-Control "no-cache";
  add_header X-Content-Type-Options nosniff;
  location / { try_files \$uri \$uri/ =404; }
}
N
fi
ln -sf "$CONF" /etc/nginx/sites-enabled/ramar-game
nginx -t && { systemctl enable --now nginx; systemctl reload nginx; }
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow 80/tcp; ufw allow 443/tcp; fi
if certbot --nginx -d "$HOST" --non-interactive --agree-tos --register-unsafely-without-email --no-redirect --keep-until-expiring; then
  echo "DONE: https://$HOST"
else
  echo "The game is up at http://$HOST but the secure certificate failed. Run this again in 15 minutes."
fi
