#!/bin/bash
# Database restore script

# Configuration from environment variables
POSTGRES_DB=${POSTGRES_DB:-grids_prod}
POSTGRES_USER=${POSTGRES_USER:-grids_user}
POSTGRES_PASSWORD=${POSTGRES_PASSWORD:-postgres}
POSTGRES_HOST=${POSTGRES_HOST:-db}
BACKUP_DIR=${BACKUP_DIR:-/backups}

# Check if a specific backup file is provided
if [ $# -eq 1 ]; then
    BACKUP_FILE=$1
    
    # Special case for demo state
    if [ "$BACKUP_FILE" == "demo" ]; then
        BACKUP_FILE="$BACKUP_DIR/demo_state.sql.gz"
    fi
else
    # Find most recent backup if none specified
    BACKUP_FILE=$(ls -t $BACKUP_DIR/backup_${POSTGRES_DB}_*.sql.gz | head -n 1)
fi

# Validate backup file exists
if [ ! -f "$BACKUP_FILE" ]; then
    echo "Error: Backup file not found: $BACKUP_FILE"
    exit 1
fi

echo "Restoring database $POSTGRES_DB from backup: $BACKUP_FILE"
echo "WARNING: This will overwrite the current database content."
echo "Press Ctrl+C within 5 seconds to cancel..."
sleep 5

# Drop existing connections to the database
echo "Dropping all connections to $POSTGRES_DB..."
PGPASSWORD="$POSTGRES_PASSWORD" psql -h $POSTGRES_HOST -U $POSTGRES_USER -d postgres -c "
SELECT pg_terminate_backend(pg_stat_activity.pid)
FROM pg_stat_activity
WHERE pg_stat_activity.datname = '$POSTGRES_DB'
  AND pid <> pg_backend_pid();"

# Drop and recreate the database
echo "Recreating database $POSTGRES_DB..."
PGPASSWORD="$POSTGRES_PASSWORD" psql -h $POSTGRES_HOST -U $POSTGRES_USER -d postgres -c "DROP DATABASE IF EXISTS $POSTGRES_DB;"
PGPASSWORD="$POSTGRES_PASSWORD" psql -h $POSTGRES_HOST -U $POSTGRES_USER -d postgres -c "CREATE DATABASE $POSTGRES_DB OWNER $POSTGRES_USER;"

# Restore from backup
echo "Restoring data from backup..."
gunzip -c $BACKUP_FILE | PGPASSWORD="$POSTGRES_PASSWORD" psql -h $POSTGRES_HOST -U $POSTGRES_USER -d $POSTGRES_DB

# Check if restore was successful
if [ $? -eq 0 ]; then
    echo "Restore completed successfully."
else
    echo "Restore failed with error code $?"
    exit 1
fi
