# Capacity Assumptions

- 20,000 monthly active operators and customers.
- 2,000 active during peak hour.
- 8 API requests per active user per hour.
- Approximate peak average: 4.5 requests/second.
- Design smoke objective: 15 requests/second with headroom.
- P95 local read/write latency objective: 250 ms.
- One application instance may fail without losing committed orders in the
  target production design.

These are educational assumptions and must be replaced with measured workload.
