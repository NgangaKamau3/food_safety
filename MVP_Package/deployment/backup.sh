#!/bin/bash
# Database backup script

# Configuration from environment variables
POSTGRES_DB=${POSTGRES_DB:-grids_prod}
POSTGRES_USER=${POSTGRES_USER:-grids_user}
POSTGRES_PASSWORD=${POSTGRES_PASSWORD:-postgres}
POSTGRES_HOST=${POSTGRES_HOST:-db}
BACKUP_DIR=${BACKUP_DIR:-/backups}
KEEP_DAYS=${KEEP_DAYS:-7}

# Date format for backup filename
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_${POSTGRES_DB}_${TIMESTAMP}.sql.gz"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Log start of backup
echo "Starting backup of $POSTGRES_DB at $(date)"

# Perform backup
PGPASSWORD="$POSTGRES_PASSWORD" pg_dump -h $POSTGRES_HOST -U $POSTGRES_USER $POSTGRES_DB | gzip > $BACKUP_FILE

# Check if backup was successful
if [ $? -eq 0 ]; then
    echo "Backup completed successfully: $BACKUP_FILE"
    
    # Remove backups older than KEEP_DAYS days
    find $BACKUP_DIR -name "backup_${POSTGRES_DB}_*.sql.gz" -mtime +$KEEP_DAYS -delete
    
    # If this is a special demo state backup (triggered externally)
    if [ "$1" == "demo" ]; then
        cp $BACKUP_FILE "$BACKUP_DIR/demo_state.sql.gz"
        echo "Demo state saved to $BACKUP_DIR/demo_state.sql.gz"
    fi
else
    echo "Backup failed with error code $?"
fi

# Sleep for 24 hours and repeat (when running as a service)
if [ "$1" != "once" ] && [ "$1" != "demo" ]; then
    echo "Next backup will occur in 24 hours"
    sleep 86400
    exec $0
fi
