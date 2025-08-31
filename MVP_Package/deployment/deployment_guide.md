# Production Deployment Guide for grids.co.ke

## 1. Prerequisites
- Domain: grids.co.ke (DNS A record to cloud host IP)
- Cloud host: AWS Lightsail, DigitalOcean, or GCP (Ubuntu 22.04 recommended)
- Docker & Docker Compose installed
- SSL: Ports 80/443 open

## 2. Environment Setup
- Copy `.env.example` to `.env` and fill secrets
- Place SSL certs from Let's Encrypt in `deployment/certs/`

## 3. Build & Run
```bash
cd MVP_Package/deployment
sudo docker-compose up --build -d
```

## 4. Database Migrations & Demo Data
```bash
docker exec -it deployment_backend_1 python manage.py migrate
# Load demo data via Django admin or custom script
```

## 5. CI/CD Pipeline (GitHub Actions)
- Add `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      - name: Build and push
        run: |
          docker-compose -f MVP_Package/deployment/docker-compose.yml up --build -d
```

## 6. Nginx Reverse Proxy
- Configured in `nginx.conf` to serve React and Django API securely

## 7. Monitoring & Backups
- Set up Prometheus/Grafana or enable logging/alerts via email/Slack
- Schedule daily PostgreSQL backups

## 8. Security Hardening
- Use HTTPS (Let's Encrypt)
- Set Django `DEBUG=False`, `ALLOWED_HOSTS=['grids.co.ke']`
- Use environment variables for all secrets
- Enable CORS and rate limiting in Django
- Run `bandit` and `npm audit` before deploy
- Enforce role-based access control
- Validate/sanitize all inputs

## 9. Demo Data & Reset Script
- Load demo data (3 restaurants, 2 NGOs, 10 pickups)
- Add a reset script to restore demo state before presentations

## 10. Final Checks
- Test live at https://grids.co.ke
- Confirm dashboard metrics update in <3 min demo flow

---

**Platform is now securely deployed and demoable at https://grids.co.ke**
