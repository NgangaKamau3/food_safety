# Disaster Recovery Plan
# Kenya Food Redistribution Platform (grids.co.ke)

## Table of Contents
1. [Introduction](#introduction)
2. [Recovery Objectives](#recovery-objectives)
3. [Critical Systems](#critical-systems)
4. [Backup Procedures](#backup-procedures)
5. [Disaster Scenarios and Recovery Procedures](#disaster-scenarios-and-recovery-procedures)
6. [Communication Plan](#communication-plan)
7. [Testing and Maintenance](#testing-and-maintenance)
8. [Recovery Checklist](#recovery-checklist)
9. [Contact Information](#contact-information)

## Introduction

This Disaster Recovery Plan (DRP) outlines the procedures to recover the Kenya Food Redistribution Platform (grids.co.ke) in the event of a system failure, data loss, or other catastrophic event. The plan is designed to minimize downtime and data loss while ensuring business continuity.

## Recovery Objectives

### Recovery Time Objective (RTO)
- **Public website**: 2 hours
- **Authentication system**: 2 hours
- **Food listing and pickup system**: 4 hours
- **SMS notification system**: 6 hours
- **M-Pesa integration**: 8 hours
- **Reporting system**: 12 hours

### Recovery Point Objective (RPO)
- **Database**: 15 minutes (maximum data loss)
- **File uploads**: 1 hour
- **System configuration**: 24 hours

## Critical Systems

1. **Database (PostgreSQL)**
   - Contains all user accounts, food listings, and transaction history
   - Priority: **Critical**

2. **Web Application (Django + React)**
   - Provides user interface and business logic
   - Priority: **High**

3. **File Storage**
   - Contains uploaded images and documents
   - Priority: **Medium**

4. **SMS Gateway**
   - Handles notifications to users
   - Priority: **Medium**

5. **M-Pesa Integration**
   - Processes payments
   - Priority: **Medium**

## Backup Procedures

### Database Backups
- **Full backups**: Daily at 01:00 EAT
- **Incremental backups**: Every 15 minutes
- **Retention**: 7 days of daily backups, 1 month of weekly backups
- **Storage**: Local and offsite (AWS S3 or equivalent)
- **Encryption**: AES-256 for offsite backups
- **Automation**: Using the `backup.sh` script in the deployment directory

```bash
# Example cron job for the backup script
0 1 * * * /opt/grids/deployment/backup.sh
```

### File Storage Backups
- **Full backup**: Daily at 02:00 EAT
- **Storage**: Offsite (AWS S3 or equivalent)
- **Retention**: 30 days

### Configuration Backups
- **Docker Compose files**: Version controlled in Git
- **Environment files**: Encrypted and stored in a secure location
- **.env files**: Backed up weekly

## Disaster Scenarios and Recovery Procedures

### Scenario 1: Database Corruption or Loss

#### Recovery Steps
1. Stop the application services:
   ```bash
   cd /opt/grids
   docker-compose stop backend
   ```

2. Restore the most recent database backup:
   ```bash
   /opt/grids/deployment/restore.sh
   ```
   
3. Verify data integrity:
   ```bash
   docker-compose exec db psql -U grids_user -d grids_prod -c "SELECT COUNT(*) FROM auth_user;"
   ```

4. Restart the application services:
   ```bash
   docker-compose start backend
   ```

### Scenario 2: Server Failure

#### Recovery Steps
1. Provision a new server with the same specifications.

2. Install Docker and Docker Compose:
   ```bash
   curl -fsSL https://get.docker.com | sh
   sudo apt-get install -y docker-compose
   ```

3. Clone the application repository:
   ```bash
   git clone https://github.com/yourorg/grids.git /opt/grids
   ```

4. Restore configuration files:
   ```bash
   # Copy the backed up .env file
   scp backup-server:/path/to/backup/.env /opt/grids/.env
   ```

5. Start the application:
   ```bash
   cd /opt/grids
   docker-compose up -d
   ```

6. Restore the database:
   ```bash
   /opt/grids/deployment/restore.sh
   ```

7. Restore file uploads:
   ```bash
   aws s3 sync s3://grids-backups/uploads /opt/grids/uploads
   ```

### Scenario 3: Data Center Outage

#### Recovery Steps
1. Activate the secondary region if available.

2. If no secondary region is available, follow the "Server Failure" procedure but with a cloud provider in a different region.

3. Update DNS records to point to the new server:
   ```bash
   # Example with Cloudflare API
   curl -X PUT "https://api.cloudflare.com/client/v4/zones/zone_id/dns_records/record_id" \
     -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
     -H "Content-Type: application/json" \
     --data '{"type":"A","name":"api.grids.co.ke","content":"NEW_IP_ADDRESS","ttl":120,"proxied":true}'
   ```

### Scenario 4: Ransomware or Security Breach

#### Recovery Steps
1. Isolate the affected systems:
   ```bash
   # Disconnect from the network if necessary
   sudo ifconfig eth0 down
   ```

2. Report the incident to relevant authorities and the security team.

3. Identify the extent of the breach and compromised data.

4. Restore from backups predating the breach:
   ```bash
   # Restore from a known good backup
   /opt/grids/deployment/restore.sh /path/to/pre-breach-backup.sql.gz
   ```

5. Apply all security patches before reconnecting to the network.

6. Change all passwords and access keys.

7. Monitor the system for signs of persistent access.

## Communication Plan

### Internal Communication
- **Primary method**: Slack (#incident-response channel)
- **Secondary method**: Phone calls (see contact list)
- **Update frequency**: Every 30 minutes during an active incident

### External Communication (Users)
- **Primary method**: Status page (status.grids.co.ke)
- **Secondary method**: Email and SMS for critical updates
- **Templates**: Pre-approved message templates are stored in `/opt/grids/comms/templates/`

## Testing and Maintenance

### Testing Schedule
- **Database restore test**: Monthly
- **Full disaster recovery simulation**: Quarterly
- **Tabletop exercise**: Bi-annually

### Maintenance
- **Plan review**: Quarterly
- **Contact information update**: Monthly
- **Documentation update**: After each test or actual recovery

## Recovery Checklist

- [ ] Identify the cause and scope of the disaster
- [ ] Notify the incident response team
- [ ] Assess the damage
- [ ] Decide on the recovery strategy
- [ ] Prepare the recovery environment
- [ ] Restore backups
- [ ] Verify system functionality
- [ ] Test critical user flows:
  - [ ] Restaurant login and food listing
  - [ ] NGO login and food reservation
  - [ ] SMS notifications
  - [ ] M-Pesa transactions
- [ ] Update status page
- [ ] Switch production traffic to recovered system
- [ ] Monitor for issues
- [ ] Conduct post-mortem analysis
- [ ] Update disaster recovery plan based on learnings

## Contact Information

### Primary Contacts
- **Technical Lead**: [Name] - [Phone] - [Email]
- **Operations Manager**: [Name] - [Phone] - [Email]
- **Database Administrator**: [Name] - [Phone] - [Email]

### External Contacts
- **Hosting Provider**: [Company] - [Support Number] - [Account ID]
- **Domain Registrar**: [Company] - [Support Number] - [Account ID]
- **SMS Gateway Provider**: [Company] - [Support Number] - [Account ID]
- **M-Pesa API Support**: Safaricom - [Support Number] - [Account ID]

### Emergency Response Team
- Available 24/7 via the emergency hotline: [Phone Number]
- Escalation path: Technical Lead → Operations Manager → CEO
