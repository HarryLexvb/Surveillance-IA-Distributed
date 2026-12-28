#!/bin/bash
# Envia tres consultas sinteticas al API indicado por API_URL.
set -euo pipefail

API_URL="${API_URL:-http://127.0.0.1:1234}"
case "$API_URL" in
  https://*) ;;
  http://127.0.0.1|http://127.0.0.1:*|http://localhost|http://localhost:*) ;;
  *) echo "API_URL debe usar https (http solo para loopback)" >&2; exit 1 ;;
esac
case "$API_URL" in
  *@*) echo "API_URL no debe contener credenciales" >&2; exit 1 ;;
esac

headers=(-H "Content-Type: application/json")
if [ -n "${API_KEY:-}" ]; then
  headers+=(-H "X-API-Key: ${API_KEY}")
fi

for body in \
  '{"type":1,"environment_type":"parking_lot"}' \
  '{"type":2,"object_name":"umbrella","color":"gray","proximity":"near"}' \
  '{"type":3,"object_name":"person"}'
do
  curl --max-time 30 -sS -X POST "${API_URL%/}/receive_characteristics" "${headers[@]}" -d "$body"
  echo
done
