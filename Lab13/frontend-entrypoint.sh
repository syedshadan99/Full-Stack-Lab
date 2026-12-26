#!/bin/sh
set -e

API_VALUE="${API_URL:-${VITE_API_URL:-/api}}"
cat <<EOF > /usr/share/nginx/html/config.js
window.__API_URL__ = "${API_VALUE}";
EOF
