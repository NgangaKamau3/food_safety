# Security Hardening for Production

## Django Backend Security

1. Update Django settings for production:
```python
# settings.py
DEBUG = False
ALLOWED_HOSTS = ['grids.co.ke']
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
SECURE_SSL_REDIRECT = True
SECURE_HSTS_SECONDS = 31536000  # 1 year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_BROWSER_XSS_FILTER = True
X_FRAME_OPTIONS = 'DENY'
```

2. Add CORS restrictions:
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    'https://grids.co.ke',
]
CORS_ALLOW_CREDENTIALS = True
```

3. Add rate limiting to the API:
```python
# settings.py
REST_FRAMEWORK = {
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
        'rest_framework.throttling.UserRateThrottle'
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '100/hour',
        'user': '1000/hour'
    }
}
```

4. Input sanitization for food listings:
```python
# models.py
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils.html import strip_tags

class FoodListing(models.Model):
    # ...
    title = models.CharField(max_length=100)
    description = models.TextField()
    
    def save(self, *args, **kwargs):
        # Sanitize text fields
        self.title = strip_tags(self.title)
        self.description = strip_tags(self.description)
        super().save(*args, **kwargs)
```

5. Role-based access control:
```python
# views.py
from rest_framework.permissions import BasePermission

class IsRestaurant(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'RESTAURANT'

class IsNGO(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'NGO'

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_staff
```

## React Frontend Security

1. Add Content Security Policy:
```html
<!-- index.html -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'self' https://grids.co.ke; img-src 'self' data:; script-src 'self';">
```

2. Protect against XSS in React:
```jsx
// Sanitize data before rendering
import DOMPurify from 'dompurify';

function SafeHTML({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />;
}
```

3. Configure environment variables for frontend:
```
# .env.production
REACT_APP_API_URL=https://grids.co.ke/api/
REACT_APP_MPESA_SANDBOX=false
```

## Security Audits

Run these commands before deployment:

```bash
# Backend security check
cd backend
pip install bandit
bandit -r .

# Frontend security check
cd frontend
npm audit
```

## SSL Configuration with Let's Encrypt

1. Install certbot on the server:
```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
```

2. Generate SSL certificate:
```bash
sudo certbot --nginx -d grids.co.ke
```

3. Auto-renewal:
```bash
sudo certbot renew --dry-run
```
