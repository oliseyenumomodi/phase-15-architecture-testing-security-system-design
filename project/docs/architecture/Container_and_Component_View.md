# Container and Component View

```mermaid
flowchart TB
  HTTP[HTTP Router and Server] --> APP[Application Services]
  APP --> DOMAIN[Order Domain]
  APP --> PORTS[Repository, Inventory, Notification and Audit Ports]
  PORTS --> INFRA[In-Memory Adapters]
  INFRA --> BREAKER[Circuit Breaker]
  CHECK[Architecture Fitness Check] -. verifies .-> DOMAIN
  TESTS[Test Portfolio] -. verifies .-> HTTP
  TESTS -. verifies .-> APP
  TESTS -. verifies .-> DOMAIN
```

Dependency direction is controlled by the automated boundary script.
