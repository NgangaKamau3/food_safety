# System Architecture: Kenya Food Redistribution Platform

```mermaid
flowchart TD
    subgraph Frontend
        A[React.js Mobile-First Web App]
        B[Service Worker (Offline Support)]
        C[Multilingual UI]
        D[Geo-Mapping (Google Maps/OSM)]
    end
    subgraph Backend
        E[Django REST API]
        F[PostgreSQL Database]
        G[JWT + OAuth Auth]
        H[Safaricom Daraja API (M-Pesa)]
    end
    subgraph Hosting
        I[Firebase/AWS]
        J[CDN (East Africa Optimized)]
    end
    A --> E
    B --> A
    C --> A
    D --> A
    E --> F
    E --> G
    E --> H
    I --> J
    J --> A
    J --> E
```

## Key Components
- **Frontend:** React.js, service workers for offline, multilingual, geo-mapping.
- **Backend:** Django REST API, PostgreSQL, JWT/OAuth, M-Pesa payments.
- **Hosting:** Firebase/AWS, CDN for East Africa.
- **Authentication:** Phone (Kenyan carriers) & email verification.
- **Payment:** Safaricom Daraja API for M-Pesa.
