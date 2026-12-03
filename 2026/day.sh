#!/bin/bash
set -e

day=$(printf '%02d' "$1")
npm run day -- "day${day}/index.ts"
