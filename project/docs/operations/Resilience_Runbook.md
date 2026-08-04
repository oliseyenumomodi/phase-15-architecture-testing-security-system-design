# Resilience Runbook

## Notification dependency
- Timeout target: 800 ms in a production adapter.
- Retry: selected transient transport failures only.
- Idempotency: order ID is the notification deduplication key.
- Circuit breaker: open after repeated failures; probe after recovery interval.
- Degraded mode: order remains created with `notificationPending=true`.
- Alert: increased pending count or open circuit.
- Recovery: verify provider health, close through successful probe and process
  pending notifications.
- Rollback: restore previous trusted release if failure is application-caused.
