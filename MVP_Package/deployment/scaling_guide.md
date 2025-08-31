# Scaling Guide: Kenya Food Redistribution Platform

This guide provides strategies for scaling the Kenya Food Redistribution Platform (grids.co.ke) as your user base and data volume grow.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Scaling](#database-scaling)
3. [Application Scaling](#application-scaling)
4. [Infrastructure Scaling](#infrastructure-scaling)
5. [Caching Strategy](#caching-strategy)
6. [Content Delivery](#content-delivery)
7. [Monitoring and Alerting](#monitoring-and-alerting)
8. [Load Balancing](#load-balancing)
9. [Estimated Costs](#estimated-costs)

## Prerequisites

Before implementing any scaling solutions, ensure you have:
- Monitoring in place (Prometheus/Grafana)
- Baseline performance metrics established
- Backups configured and tested
- CI/CD pipeline operational

## Database Scaling

### Vertical Scaling
- **Current setup**: PostgreSQL on a single server
- **Next step**: Increase RAM/CPU on the database server
  ```bash
  # Example update to docker-compose.yml
  services:
    db:
      deploy:
        resources:
          limits:
            cpus: '2'
            memory: 4G
  ```

### Horizontal Scaling
- **PostgreSQL Read Replicas**:
  1. Set up a read replica for read-heavy operations
  2. Configure the Django app to use the replica for read operations
  
  ```python
  # settings.py
  DATABASES = {
      'default': {
          'ENGINE': 'django.db.backends.postgresql',
          'NAME': os.environ.get('POSTGRES_DB', 'grids_prod'),
          # Write operations configuration
      },
      'readonly': {
          'ENGINE': 'django.db.backends.postgresql',
          'NAME': os.environ.get('POSTGRES_DB', 'grids_prod'),
          # Read replica configuration
      }
  }
  
  # Example middleware to route read operations
  class ReadOnlyRoutingMiddleware:
      def db_for_read(self, model, **hints):
          return 'readonly'
      
      def db_for_write(self, model, **hints):
          return 'default'
  ```

### Sharding Considerations
- Implement sharding when you exceed 500K food items or 1000 active restaurants
- Shard by geographic region (Nairobi, Mombasa, etc.)

## Application Scaling

### Django Backend
- **Gunicorn Workers**:
  ```bash
  # Adjust worker count based on CPU cores
  # workers = (2 * CPU cores) + 1
  gunicorn app.wsgi:application --workers=5 --threads=2
  ```

- **Asynchronous Processing**:
  1. Implement Celery for background tasks
  2. Move the following to background tasks:
     - SMS notifications
     - Email sending
     - Report generation
     - M-Pesa payment processing

  ```python
  # tasks.py
  @app.task
  def send_pickup_notification(phone_number, message):
      # SMS sending logic
      pass
      
  @app.task
  def generate_monthly_report(ngo_id):
      # Report generation logic
      pass
  ```

### React Frontend
- Implement server-side rendering for initial page load
- Configure code splitting for all routes
- Enable static asset caching with proper cache headers

## Infrastructure Scaling

### Docker Swarm Setup
```bash
# Initialize swarm on main server
docker swarm init

# Get join token for worker nodes
docker swarm join-token worker

# Deploy stack
docker stack deploy -c docker-compose.yml grids
```

### Kubernetes Migration Path
1. Create Kubernetes manifests for each service
2. Set up autoscaling based on CPU/memory metrics
   ```yaml
   apiVersion: autoscaling/v2beta2
   kind: HorizontalPodAutoscaler
   metadata:
     name: backend-hpa
   spec:
     scaleTargetRef:
       apiVersion: apps/v1
       kind: Deployment
       name: backend
     minReplicas: 2
     maxReplicas: 10
     metrics:
     - type: Resource
       resource:
         name: cpu
         target:
           type: Utilization
           averageUtilization: 70
   ```

## Caching Strategy

### Redis Caching
- Implement Redis for:
  1. Session storage
  2. Cache frequently accessed data
  3. Rate limiting
  
```python
# settings.py
CACHES = {
    'default': {
        'BACKEND': 'django_redis.cache.RedisCache',
        'LOCATION': 'redis://redis:6379/1',
        'OPTIONS': {
            'CLIENT_CLASS': 'django_redis.client.DefaultClient',
        }
    }
}

# Cache the dashboard data
@method_decorator(cache_page(60 * 5), name='dispatch')
class DashboardView(APIView):
    # View logic
```

### Object-Level Caching
```python
# models.py
class FoodItem(models.Model):
    # ... model fields ...
    
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # Invalidate cache when model changes
        cache.delete(f'food_item_{self.id}')
```

## Content Delivery

### CloudFlare Integration
1. Set up CloudFlare as your DNS provider
2. Enable CDN for static assets
3. Configure page rules for caching static content

### Image Optimization
- Implement image resizing and optimization
- Store images in an object storage service with CDN capabilities

## Monitoring and Alerting

### Key Metrics to Monitor
- API response time (p95, p99 percentiles)
- Database query performance
- Error rates
- M-Pesa transaction success rate
- SMS delivery rate

### Alerting Thresholds
```yaml
# Example Prometheus alert rule
groups:
- name: grids_alerts
  rules:
  - alert: HighAPILatency
    expr: histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket{job="django"}[5m])) by (le)) > 1
    for: 5m
    labels:
      severity: warning
    annotations:
      summary: "High API latency"
      description: "95th percentile API latency is above 1 second for the last 5 minutes"
```

## Load Balancing

### Nginx Configuration
```nginx
upstream backend_servers {
    server backend1:8000;
    server backend2:8000;
    server backend3:8000;
}

server {
    listen 80;
    server_name api.grids.co.ke;
    
    location / {
        proxy_pass http://backend_servers;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### HAProxy (Alternative)
- Consider HAProxy for more advanced load balancing features
- Set up SSL termination at the load balancer

## Estimated Costs

### Startup Phase (0-500 users)
- Single VPS with 4 cores, 8GB RAM: $40/month
- Database backup storage: $5/month
- SMS costs: ~$0.01 per SMS × estimated volume
- Total: ~$60-100/month

### Growth Phase (500-5,000 users)
- 2-3 application servers: $120/month
- Database server (primary): $60/month
- Read replica: $40/month
- Redis cache: $20/month
- Load balancer: $20/month
- Monitoring: $20/month
- SMS costs: ~$0.01 per SMS × increased volume
- Total: ~$300-400/month

### Scale Phase (5,000+ users)
- 4+ application servers with autoscaling: $200-400/month
- Database cluster: $200/month
- CDN/Object Storage: $50/month
- Message queue: $30/month
- Monitoring and logging: $50/month
- SMS costs: Consider bulk pricing
- Total: ~$600-1000/month

## Implementation Roadmap

1. **Phase 1** (Current - 500 users)
   - Implement Redis caching
   - Set up monitoring with Prometheus/Grafana
   - Optimize database queries
   
2. **Phase 2** (500 - 2,000 users)
   - Add a second application server
   - Implement Nginx load balancing
   - Set up read replicas for the database
   
3. **Phase 3** (2,000 - 5,000 users)
   - Migrate to Kubernetes
   - Implement autoscaling
   - Set up CDN for static assets
   
4. **Phase 4** (5,000+ users)
   - Implement database sharding
   - Set up full high-availability architecture
   - Optimize for global access if expanding beyond Kenya
