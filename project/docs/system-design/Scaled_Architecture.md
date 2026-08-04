# Scaled Architecture

```mermaid
flowchart LR
  CLIENTS[Web, Mobile and Operations Clients] --> LB[Load Balancer]
  LB --> A1[Stateless App Instance]
  LB --> A2[Stateless App Instance]
  A1 --> DB[(Primary Transaction Database)]
  A2 --> DB
  DB --> REPLICA[(Read Replica)]
  A1 --> QUEUE[Notification Queue]
  A2 --> QUEUE
  QUEUE --> WORKERS[Idempotent Notification Workers]
  A1 --> CACHE[Public Product Cache]
  A2 --> CACHE
  OBS[Metrics, Logs and Traces] --- A1
  OBS --- A2
  OBS --- WORKERS
```

Actor-specific order data and authorization decisions are not cached. Order
creation requires durable idempotency and transactional stock reservation.
