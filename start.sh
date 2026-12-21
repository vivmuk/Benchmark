#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/site"
exec python3 serve.py "${PORT:-8080}"
