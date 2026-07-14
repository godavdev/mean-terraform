#!/bin/sh
set -e

API_URL="${API_URL:-http://localhost:3000/rpc}"

export API_URL

envsubst '$API_URL' < /usr/share/nginx/html/rpc-config.template.js > /usr/share/nginx/html/rpc-config.js

exec "$@"
