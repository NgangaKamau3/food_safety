# Data Flow Adaptation for Kenya

```mermaid
sequenceDiagram
    participant R as Restaurant
    participant S as System
    participant N as NGO/Community Org
    participant V as Volunteer/Delivery Partner

    R->>S: Submit food listing (with expiry)
    S->>S: Geotag listing (Nairobi, Mombasa, Kisumu)
    S->>N: Send alert (push notification + SMS)
    N->>S: Reserve & confirm pickup
    N->>V: Optionally request delivery partner (boda boda)
    V->>S: Pickup logged
    S->>N: Transaction logged for NGO/CSR records
```

## Steps
1. Restaurant submits listing (expiry window)
2. System geotags listing
3. NGO receives alert (push + SMS)
4. NGO reserves and confirms pickup
5. Pickup logged (option to request delivery partner)
6. Transaction logged for records
