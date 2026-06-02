#!/bin/bash

set -euo pipefail

BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/cloudtask_db_backup_$TIMESTAMP.sql"

mkdir -p "$BACKUP_DIR"

echo "Starting PostgreSQL backup..."

docker compose exec -T postgres pg_dump \
  -U cloudtask_user \
  -d cloudtask_db \
  > "$BACKUP_FILE"

echo "Backup completed:"
echo "$BACKUP_FILE"
