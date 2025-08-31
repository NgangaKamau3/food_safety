#!/bin/bash
# Health check script for Kenya Food Redistribution Platform
# This script checks the health of all critical components of the system

set -e

# Configuration
API_URL=${API_URL:-"https://api.grids.co.ke"}
FRONTEND_URL=${FRONTEND_URL:-"https://grids.co.ke"}
DB_HOST=${DB_HOST:-"localhost"}
DB_PORT=${DB_PORT:-"5432"}
DB_USER=${DB_USER:-"grids_user"}
DB_PASSWORD=${DB_PASSWORD:-"postgres"}
DB_NAME=${DB_NAME:-"grids_prod"}
REDIS_HOST=${REDIS_HOST:-"localhost"}
REDIS_PORT=${REDIS_PORT:-"6379"}
SLACK_WEBHOOK=${SLACK_WEBHOOK:-""}
CHECK_THRESHOLD=${CHECK_THRESHOLD:-"80"}  # Percentage threshold for health checks to pass

# Colors for terminal output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
NC='\033[0m' # No Color

# Initialize counters
total_checks=0
passed_checks=0

# Function to print status
print_status() {
    if [ "$1" -eq 0 ]; then
        echo -e "[${GREEN}OK${NC}] $2"
        passed_checks=$((passed_checks+1))
    else
        echo -e "[${RED}FAIL${NC}] $2 - $3"
    fi
    total_checks=$((total_checks+1))
}

# Function to send Slack notification
send_slack_notification() {
    local status="$1"
    local message="$2"
    local color="good"
    
    if [ "$status" != "healthy" ]; then
        color="danger"
    fi
    
    if [ -n "$SLACK_WEBHOOK" ]; then
        curl -s -X POST --data-urlencode "payload={\"attachments\": [{\"color\": \"$color\", \"title\": \"Health Check $status\", \"text\": \"$message\"}]}" "$SLACK_WEBHOOK" > /dev/null
    fi
}

echo "=== Kenya Food Redistribution Platform Health Check ==="
echo "Started at: $(date)"
echo "=================================================="

# Check if backend API is reachable
echo -e "\n${YELLOW}Checking Backend API:${NC}"
api_status=$(curl -s -o /dev/null -w "%{http_code}" "$API_URL/api/v1/health/" 2>/dev/null || echo "000")
if [ "$api_status" -eq 200 ]; then
    print_status 0 "Backend API is reachable"
    
    # Check API response time
    api_time=$(curl -s -w "%{time_total}" -o /dev/null "$API_URL/api/v1/health/" 2>/dev/null)
    if (( $(echo "$api_time < 1.0" | bc -l) )); then
        print_status 0 "API response time: ${api_time}s"
    else
        print_status 1 "API response time: ${api_time}s" "Response time is too high (>1s)"
    fi
else
    print_status 1 "Backend API is not reachable" "HTTP status: $api_status"
fi

# Check if frontend is reachable
echo -e "\n${YELLOW}Checking Frontend:${NC}"
frontend_status=$(curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL" 2>/dev/null || echo "000")
if [ "$frontend_status" -eq 200 ]; then
    print_status 0 "Frontend is reachable"
    
    # Check frontend response time
    frontend_time=$(curl -s -w "%{time_total}" -o /dev/null "$FRONTEND_URL" 2>/dev/null)
    if (( $(echo "$frontend_time < 2.0" | bc -l) )); then
        print_status 0 "Frontend response time: ${frontend_time}s"
    else
        print_status 1 "Frontend response time: ${frontend_time}s" "Response time is too high (>2s)"
    fi
else
    print_status 1 "Frontend is not reachable" "HTTP status: $frontend_status"
fi

# Check database connection
echo -e "\n${YELLOW}Checking Database:${NC}"
if command -v psql > /dev/null; then
    if PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "SELECT 1" > /dev/null 2>&1; then
        print_status 0 "Database connection successful"
        
        # Check database size
        db_size=$(PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -t -c "SELECT pg_size_pretty(pg_database_size('$DB_NAME'));" | tr -d ' ')
        print_status 0 "Database size: $db_size"
        
        # Check active connections
        connections=$(PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -t -c "SELECT count(*) FROM pg_stat_activity;" | tr -d ' ')
        print_status 0 "Active database connections: $connections"
    else
        print_status 1 "Database connection failed" "Could not connect to PostgreSQL"
    fi
else
    print_status 1 "PostgreSQL client not installed" "Please install PostgreSQL client tools"
fi

# Check Redis connection
echo -e "\n${YELLOW}Checking Redis:${NC}"
if command -v redis-cli > /dev/null; then
    if redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" ping > /dev/null 2>&1; then
        print_status 0 "Redis connection successful"
        
        # Check Redis memory usage
        redis_memory=$(redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" info memory | grep used_memory_human | cut -d: -f2 | tr -d '\r')
        print_status 0 "Redis memory usage: $redis_memory"
    else
        print_status 1 "Redis connection failed" "Could not connect to Redis"
    fi
else
    print_status 1 "Redis client not installed" "Please install Redis client tools"
fi

# Check disk space
echo -e "\n${YELLOW}Checking Disk Space:${NC}"
disk_usage=$(df -h / | awk 'NR==2 {print $5}' | tr -d '%')
if [ "$disk_usage" -lt 90 ]; then
    print_status 0 "Disk usage: ${disk_usage}%"
else
    print_status 1 "Disk usage: ${disk_usage}%" "Disk space critically low"
fi

# Check memory usage
echo -e "\n${YELLOW}Checking Memory:${NC}"
memory_usage=$(free | grep Mem | awk '{print int($3/$2 * 100)}')
if [ "$memory_usage" -lt 90 ]; then
    print_status 0 "Memory usage: ${memory_usage}%"
else
    print_status 1 "Memory usage: ${memory_usage}%" "Memory usage critically high"
fi

# Check CPU load
echo -e "\n${YELLOW}Checking CPU Load:${NC}"
cpu_load=$(top -bn1 | grep "Cpu(s)" | awk '{print int($2 + $4)}')
if [ "$cpu_load" -lt 80 ]; then
    print_status 0 "CPU load: ${cpu_load}%"
else
    print_status 1 "CPU load: ${cpu_load}%" "CPU load critically high"
fi

# Check Docker status
echo -e "\n${YELLOW}Checking Docker:${NC}"
if command -v docker > /dev/null; then
    if docker info > /dev/null 2>&1; then
        print_status 0 "Docker daemon is running"
        
        # Check running containers
        running_containers=$(docker ps --format "{{.Names}}" | wc -l)
        print_status 0 "Running containers: $running_containers"
    else
        print_status 1 "Docker daemon is not running" "Docker service may be down"
    fi
else
    print_status 1 "Docker not installed" "Please install Docker"
fi

# Check SSL certificates
echo -e "\n${YELLOW}Checking SSL Certificates:${NC}"
if command -v openssl > /dev/null; then
    domain=$(echo "$API_URL" | sed -e 's|^[^/]*//||' -e 's|/.*$||')
    ssl_expiry=$(echo | openssl s_client -servername "$domain" -connect "$domain":443 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
    if [ -n "$ssl_expiry" ]; then
        expiry_date=$(date -d "$ssl_expiry" +%s)
        current_date=$(date +%s)
        days_left=$(( (expiry_date - current_date) / 86400 ))
        
        if [ "$days_left" -gt 30 ]; then
            print_status 0 "SSL certificate expires in $days_left days"
        else
            print_status 1 "SSL certificate expires in $days_left days" "Certificate will expire soon"
        fi
    else
        print_status 1 "Could not check SSL certificate" "Unable to connect or retrieve certificate information"
    fi
else
    print_status 1 "OpenSSL not installed" "Please install OpenSSL"
fi

# Calculate health percentage
health_percentage=$((passed_checks * 100 / total_checks))
echo "=================================================="
echo "Health Check Summary:"
echo "Passed: $passed_checks/$total_checks checks"
echo "Health: $health_percentage%"

# Determine overall status
if [ "$health_percentage" -ge "$CHECK_THRESHOLD" ]; then
    echo -e "${GREEN}Overall Status: HEALTHY${NC}"
    overall_status="healthy"
    status_message="System is healthy ($health_percentage% checks passing)"
else
    echo -e "${RED}Overall Status: UNHEALTHY${NC}"
    overall_status="unhealthy"
    status_message="System is unhealthy (only $health_percentage% checks passing)"
fi

# Send notification if webhook is configured
if [ -n "$SLACK_WEBHOOK" ]; then
    echo "Sending status notification..."
    send_slack_notification "$overall_status" "$status_message"
fi

# Exit with appropriate status code
if [ "$overall_status" = "healthy" ]; then
    exit 0
else
    exit 1
fi
