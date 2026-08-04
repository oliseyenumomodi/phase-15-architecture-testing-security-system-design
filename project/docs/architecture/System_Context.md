# System Context

```mermaid
flowchart LR
  CUSTOMER[Authenticated Customer] --> API[Commerce Operations API]
  OPERATOR[Operations Team] --> API
  API --> INVENTORY[Inventory Port]
  API --> ORDERS[Order Repository Port]
  API --> NOTIFY[Notification Provider]
  API --> AUDIT[Security and Operations Audit]
```

The reference is a modular monolith. Business policy remains independent of
HTTP and concrete infrastructure. The notification dependency may degrade
without losing the committed order.
