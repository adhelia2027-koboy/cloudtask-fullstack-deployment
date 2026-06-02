#!/bin/bash

set -euo pipefail

BACKUP_FILE="${1:-}"

if [ -z "$BACKUP_FILE" ]; then
  echo "Usage: ./scripts/restore-db.sh backups/cloudtask_db_backup_YYYYMMDD_HHMMSS.sql"
  exit 1
fi

if [ ! -f "$BACKUP_FILE" ]; then
  echo "Backup file not found: $BACKUP_FILE"
  exit 1
fi

echo "Restoring PostgreSQL database from:"
echo "$BACKUP_FILE"

docker compose exec -T postgres psql \
  -U cloudtask_user \
  -d cloudtask_db \
  < "$BACKUP_FILE"

echo "Restore completed successfully."
