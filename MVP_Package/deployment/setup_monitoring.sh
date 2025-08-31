#!/bin/bash
# Monitoring setup script for Prometheus and Grafana

set -e

MONITORING_DIR=${MONITORING_DIR:-/opt/grids/monitoring}
PROMETHEUS_PORT=${PROMETHEUS_PORT:-9090}
GRAFANA_PORT=${GRAFANA_PORT:-3000}
CADVISOR_PORT=${CADVISOR_PORT:-8080}
NODE_EXPORTER_PORT=${NODE_EXPORTER_PORT:-9100}
DOMAIN=${DOMAIN:-grids.co.ke}

# Create directory structure
mkdir -p ${MONITORING_DIR}/{prometheus,grafana,cadvisor,node-exporter}
mkdir -p ${MONITORING_DIR}/prometheus/data
mkdir -p ${MONITORING_DIR}/grafana/data

echo "Creating Prometheus configuration..."
cat > ${MONITORING_DIR}/prometheus/prometheus.yml << EOF
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:${PROMETHEUS_PORT}']

  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:${NODE_EXPORTER_PORT}']

  - job_name: 'cadvisor'
    static_configs:
      - targets: ['cadvisor:${CADVISOR_PORT}']

  - job_name: 'django'
    metrics_path: '/metrics'
    static_configs:
      - targets: ['backend:8000']

  - job_name: 'nginx'
    static_configs:
      - targets: ['nginx-exporter:9113']
EOF

echo "Creating Docker Compose file for monitoring..."
cat > ${MONITORING_DIR}/docker-compose.yml << EOF
version: '3.8'

services:
  prometheus:
    image: prom/prometheus:latest
    container_name: prometheus
    restart: unless-stopped
    volumes:
      - ${MONITORING_DIR}/prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
      - ${MONITORING_DIR}/prometheus/data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/usr/share/prometheus/console_libraries'
      - '--web.console.templates=/usr/share/prometheus/consoles'
    ports:
      - "${PROMETHEUS_PORT}:9090"

  grafana:
    image: grafana/grafana:latest
    container_name: grafana
    restart: unless-stopped
    volumes:
      - ${MONITORING_DIR}/grafana/data:/var/lib/grafana
    environment:
      - GF_SECURITY_ADMIN_USER=admin
      - GF_SECURITY_ADMIN_PASSWORD=grids_monitoring
      - GF_USERS_ALLOW_SIGN_UP=false
    ports:
      - "${GRAFANA_PORT}:3000"
    depends_on:
      - prometheus

  node-exporter:
    image: prom/node-exporter:latest
    container_name: node-exporter
    restart: unless-stopped
    volumes:
      - /proc:/host/proc:ro
      - /sys:/host/sys:ro
      - /:/rootfs:ro
    command:
      - '--path.procfs=/host/proc'
      - '--path.sysfs=/host/sys'
      - '--path.rootfs=/rootfs'
    ports:
      - "${NODE_EXPORTER_PORT}:9100"

  cadvisor:
    image: gcr.io/cadvisor/cadvisor:latest
    container_name: cadvisor
    restart: unless-stopped
    volumes:
      - /:/rootfs:ro
      - /var/run:/var/run:ro
      - /sys:/sys:ro
      - /var/lib/docker/:/var/lib/docker:ro
      - /dev/disk/:/dev/disk:ro
    ports:
      - "${CADVISOR_PORT}:8080"

  nginx-exporter:
    image: nginx/nginx-prometheus-exporter:latest
    container_name: nginx-exporter
    restart: unless-stopped
    command:
      - '-nginx.scrape-uri=http://nginx/nginx_status'
    ports:
      - "9113:9113"
    depends_on:
      - prometheus

networks:
  default:
    external:
      name: grids_network
EOF

echo "Creating Grafana datasource provisioning..."
mkdir -p ${MONITORING_DIR}/grafana/provisioning/{datasources,dashboards}

cat > ${MONITORING_DIR}/grafana/provisioning/datasources/prometheus.yml << EOF
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
EOF

echo "Setting up Nginx configuration for monitoring..."
cat > ${MONITORING_DIR}/monitoring.conf << EOF
# Prometheus UI
server {
    listen 80;
    server_name prometheus.${DOMAIN};

    location / {
        proxy_pass http://localhost:${PROMETHEUS_PORT};
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        auth_basic "Restricted Access";
        auth_basic_user_file /etc/nginx/.htpasswd;
    }
}

# Grafana UI
server {
    listen 80;
    server_name grafana.${DOMAIN};

    location / {
        proxy_pass http://localhost:${GRAFANA_PORT};
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
EOF

echo "Creating basic authentication for Prometheus..."
htpasswd -bc ${MONITORING_DIR}/.htpasswd admin grids_monitoring

echo "Starting monitoring services..."
cd ${MONITORING_DIR}
docker-compose up -d

echo "Setting up Nginx configurations..."
if [ -d /etc/nginx/sites-available ]; then
    cp ${MONITORING_DIR}/monitoring.conf /etc/nginx/sites-available/
    ln -sf /etc/nginx/sites-available/monitoring.conf /etc/nginx/sites-enabled/
    cp ${MONITORING_DIR}/.htpasswd /etc/nginx/
    systemctl restart nginx
else
    echo "Nginx configuration directory not found. Please manually configure Nginx."
fi

echo "Monitoring setup complete!"
echo "Prometheus UI: http://prometheus.${DOMAIN}"
echo "Grafana UI: http://grafana.${DOMAIN}"
echo "Grafana default credentials: admin / grids_monitoring"
