#!/bin/bash
# Arranca el API. Por defecto escucha en 127.0.0.1:1234.
# Variables: API_HOST, API_PORT, API_KEY, API_ALLOWED_HOSTS, SSL_CERTFILE, SSL_KEYFILE.
set -euo pipefail
cd "$(dirname "$0")"
exec python3 main.py
